import { execFileSync, spawn } from "node:child_process"
import fs from "node:fs"
import http from "node:http"
import path from "node:path"

const rootDir = path.resolve(import.meta.dirname, "..")
const outDir = path.join(rootDir, "out")
const skipBuild = process.argv.includes("--skip-build")
const verbose = process.argv.includes("--verbose")

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome-stable",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean)

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate
    }
  }
  throw new Error(
    "Could not find Chrome/Chromium binary. Set CHROME_PATH to a Chrome executable."
  )
}

function collectRoutes(dir, base = "") {
  const routes = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith("_next")) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      routes.push(...collectRoutes(full, `${base}/${entry.name}`))
    } else if (entry.name === "index.html") {
      routes.push(base === "" ? "/" : `${base}/`)
    } else if (entry.name === "404.html" && base === "") {
      routes.push("/404.html")
    }
  }
  return routes.sort()
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0])
      let filePath = path.join(outDir, urlPath)
      if (urlPath.endsWith("/")) {
        filePath = path.join(outDir, urlPath, "index.html")
      } else if (
        fs.existsSync(filePath) &&
        fs.statSync(filePath).isDirectory()
      ) {
        filePath = path.join(filePath, "index.html")
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404)
        res.end("Not found")
        return
      }
      const ext = path.extname(filePath)
      res.writeHead(200, {
        "Content-Type": mimeTypes[ext] || "application/octet-stream",
      })
      fs.createReadStream(filePath).pipe(res)
    })
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port })
    })
  })
}

async function waitForDevTools(cdpPort) {
  for (let i = 0; i < 60; i++) {
    try {
      const response = await fetch(`http://127.0.0.1:${cdpPort}/json`)
      const targets = await response.json()
      const page = targets.find((target) => target.type === "page")
      if (page?.webSocketDebuggerUrl) {
        return page.webSocketDebuggerUrl
      }
    } catch {
      // Chrome is still starting
    }
    await new Promise((resolve) => setTimeout(resolve, 150))
  }
  throw new Error("Timed out waiting for Chrome DevTools Protocol")
}

function connectCdp(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl)
    let id = 0
    const pending = new Map()
    const listeners = new Map()

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data)
      if (message.id && pending.has(message.id)) {
        const { res, rej } = pending.get(message.id)
        pending.delete(message.id)
        if (message.error) {
          rej(new Error(message.error.message))
        } else {
          res(message.result)
        }
      } else if (message.method && listeners.has(message.method)) {
        for (const fn of listeners.get(message.method)) {
          fn(message.params)
        }
      }
    }

    ws.onopen = () => {
      resolve({
        send(method, params = {}) {
          const currentId = ++id
          return new Promise((res, rej) => {
            pending.set(currentId, { res, rej })
            ws.send(JSON.stringify({ id: currentId, method, params }))
          })
        },
        once(method) {
          return new Promise((res) => {
            const list = listeners.get(method) || []
            const handler = (params) => {
              listeners.set(
                method,
                (listeners.get(method) || []).filter((fn) => fn !== handler)
              )
              res(params)
            }
            list.push(handler)
            listeners.set(method, list)
          })
        },
        close() {
          ws.close()
        },
      })
    }

    ws.onerror = reject
  })
}

const pageAuditExpression = `(async () => {
  await document.fonts.ready;

  const isExcluded = (el) => {
    if (!el || el.closest("nav, header, footer, table, pre, code, button, form, dl, [data-no-line-check]")) {
      return true;
    }
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") return true;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return true;
    return false;
  };

  // Collect all prose leaf blocks:
  // 1. Elements with .prose-lines (if a container div has .prose-lines, descend to its <p>/<li> children)
  // 2. Any visible <p> or <li> outside excluded regions that looks like prose (contains sentence punctuation or >3 words)
  const targetSet = new Set();

  for (const el of document.querySelectorAll(".prose-lines")) {
    if (isExcluded(el)) continue;
    const tag = el.tagName.toLowerCase();
    if (tag === "div" || tag === "section" || tag === "article" || tag === "ul" || tag === "ol") {
      for (const child of el.querySelectorAll("p, li")) {
        if (!isExcluded(child)) targetSet.add(child);
      }
    } else {
      targetSet.add(el);
    }
  }

  for (const el of document.querySelectorAll("p, li")) {
    if (isExcluded(el) || targetSet.has(el)) continue;
    const text = (el.textContent || "").trim();
    if (!text) continue;
    // Skip short labels/metadata eyebrows without sentence-ending punctuation
    const hasSentenceEnd = /[.!?]["'”’)]*$/.test(text);
    const isMetaDotList = text.includes(" · ") && !hasSentenceEnd;
    if (hasSentenceEnd && !isMetaDotList) {
      targetSet.add(el);
    }
  }

  const measureRangeRows = (range, lineHeight) => {
    const rects = [...range.getClientRects()].filter(
      (r) => r.width > 0.5 && r.height > 0.5
    );
    const rowCenters = [];
    const threshold = Math.max(8, lineHeight * 0.45);
    for (const r of rects) {
      const center = r.top + r.height / 2;
      if (!rowCenters.some((c) => Math.abs(c - center) <= threshold)) {
        rowCenters.push(center);
      }
    }
    return rowCenters.length;
  };

  const hasMultipleSentences = (lineText, plainNonCodeText) => {
    // Strip leading numbered list marker like "1. " or "2. "
    const cleaned = plainNonCodeText
      .replace(/^\\s*\\d+\\.\\s+/, "")
      // Mask common abbreviations
      .replace(/\\b(?:e\\.g|i\\.e|U\\.S|Mr|Mrs|Ms|Dr|St|vs|etc|a\\.m|p\\.m)\\./gi, (m) => m.replace(/\\./g, "_"))
      // Mask ellipsis
      .replace(/\\.\\.\\./g, "___")
      // Mask version numbers / decimals like 1.10 or v1.2
      .replace(/\\d+\\.\\d+/g, "0_0");

    // Look for sentence-ending punctuation followed by whitespace and a new sentence start
    return /[.!?]["'”’)]*\\s+["'“‘(\\[]?[A-Z0-9]/.test(cleaned);
  };

  const extractLogicalLines = (el) => {
    // If element uses explicit <span class="block"> children, treat each block span as a line
    const directBlockSpans = [...el.children].filter(
      (child) => child.tagName === "SPAN" && getComputedStyle(child).display === "block"
    );
    if (directBlockSpans.length > 0) {
      const lh = parseFloat(getComputedStyle(el).lineHeight) || 24;
      return directBlockSpans.map((span) => {
        const range = document.createRange();
        range.selectNodeContents(span);
        const text = (span.textContent || "").replace(/\\s+/g, " ").trim();
        let nonCode = "";
        const walker = document.createTreeWalker(span, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          if (!n.parentElement?.closest("code")) nonCode += n.nodeValue;
          else nonCode += " CODE ";
        }
        return {
          text,
          nonCode: nonCode.replace(/\\s+/g, " ").trim(),
          rows: measureRangeRows(range, lh),
          colWidth: Math.round(span.getBoundingClientRect().width),
          fontSize: getComputedStyle(span).fontSize,
        };
      });
    }

    const style = getComputedStyle(el);
    const lh = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.5;
    const isPreLine = style.whiteSpace === "pre-line" || style.whiteSpace === "pre" || style.whiteSpace === "pre-wrap";

    // Walk text nodes and build segments split at newlines (when pre-line)
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const lines = [];
    let current = { segments: [] };

    const pushCurrent = () => {
      const rawText = current.segments.map((s) => s.text).join("");
      const trimmed = rawText.replace(/[ \\t]+/g, " ").trim();
      if (trimmed.length > 0) {
        // Trim leading/trailing whitespace offsets for accurate range measurement
        let startIdx = 0;
        while (startIdx < current.segments.length && current.segments[startIdx].text.trim() === "") {
          startIdx++;
        }
        let endIdx = current.segments.length - 1;
        while (endIdx >= startIdx && current.segments[endIdx].text.trim() === "") {
          endIdx--;
        }
        const firstSeg = current.segments[startIdx];
        const lastSeg = current.segments[endIdx];
        const leadSpaces = firstSeg.text.length - firstSeg.text.trimStart().length;
        const trailSpaces = lastSeg.text.length - lastSeg.text.trimEnd().length;

        const range = document.createRange();
        range.setStart(firstSeg.node, firstSeg.start + leadSpaces);
        range.setEnd(lastSeg.node, lastSeg.end - trailSpaces);

        const nonCode = current.segments
          .map((s) => (s.inCode ? " CODE " : s.text))
          .join("")
          .replace(/\\s+/g, " ")
          .trim();

        lines.push({
          text: trimmed,
          nonCode,
          rows: measureRangeRows(range, lh),
          colWidth: Math.round(el.getBoundingClientRect().width),
          fontSize: style.fontSize,
        });
      }
      current = { segments: [] };
    };

    let node;
    while ((node = walker.nextNode())) {
      const value = node.nodeValue || "";
      const inCode = Boolean(node.parentElement?.closest("code"));
      if (!isPreLine) {
        if (value.length > 0) {
          current.segments.push({ node, start: 0, end: value.length, text: value, inCode });
        }
      } else {
        let pos = 0;
        while (pos < value.length) {
          const nl = value.indexOf("\\n", pos);
          if (nl === -1) {
            current.segments.push({ node, start: pos, end: value.length, text: value.slice(pos), inCode });
            break;
          }
          if (nl > pos) {
            current.segments.push({ node, start: pos, end: nl, text: value.slice(pos, nl), inCode });
          }
          pushCurrent();
          pos = nl + 1;
        }
      }
    }
    pushCurrent();
    return lines;
  };

  const violations = [];
  let linesChecked = 0;

  for (const el of targetSet) {
    const lines = extractLogicalLines(el);
    for (const line of lines) {
      linesChecked++;
      const multi = hasMultipleSentences(line.text, line.nonCode);
      if (line.rows > 1 || multi) {
        violations.push({
          kind: line.rows > 1 && multi ? "WRAP+MULTI" : line.rows > 1 ? "WRAP" : "MULTI",
          rows: line.rows,
          colWidth: line.colWidth,
          fontSize: line.fontSize,
          text: line.text,
        });
      }
    }
  }

  return {
    linesChecked,
    docOverflow: document.documentElement.scrollWidth > window.innerWidth,
    violations,
  };
})()`

async function main() {
  if (!skipBuild) {
    console.log("Building site before line check...")
    execFileSync("npm", ["run", "build"], {
      cwd: rootDir,
      stdio: "inherit",
    })
  }

  if (!fs.existsSync(outDir)) {
    throw new Error("out/ directory not found. Run npm run build first.")
  }

  const routes = collectRoutes(outDir)
  const { server, port } = await startStaticServer()
  const cdpPort = 9270 + Math.floor(Math.random() * 200)
  const userDataDir = `/tmp/chrome-check-lines-${process.pid}`
  const chrome = spawn(
    findChrome(),
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      `--user-data-dir=${userDataDir}`,
      `--remote-debugging-port=${cdpPort}`,
      "--window-size=1280,900",
      "about:blank",
    ],
    { stdio: "ignore" }
  )

  let totalLines = 0
  let totalWrapped = 0
  let totalMulti = 0
  let mobileOverflows = 0

  try {
    const wsUrl = await waitForDevTools(cdpPort)
    const cdp = await connectCdp(wsUrl)
    await cdp.send("Page.enable")
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1280,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    })

    for (const route of routes) {
      const loaded = cdp.once("Page.loadEventFired")
      await cdp.send("Page.navigate", {
        url: `http://127.0.0.1:${port}${route}`,
      })
      await loaded
      await new Promise((resolve) => setTimeout(resolve, 60))

      const evalResult = await cdp.send("Runtime.evaluate", {
        awaitPromise: true,
        returnByValue: true,
        expression: pageAuditExpression,
      })

      if (evalResult.exceptionDetails) {
        throw new Error(
          `Evaluation failed on ${route}: ${evalResult.exceptionDetails.text}`
        )
      }

      const { linesChecked, docOverflow, violations } = evalResult.result.value
      totalLines += linesChecked

      if (docOverflow) {
        console.error(`[OVERFLOW 1280px] ${route}`)
        totalWrapped++
      }

      if (violations.length > 0) {
        console.log(`\n${route} (${violations.length} issues):`)
        for (const v of violations) {
          if (v.kind.includes("WRAP")) totalWrapped++
          if (v.kind.includes("MULTI")) totalMulti++
          console.log(
            `  [${v.kind}${v.rows > 1 ? ` ${v.rows}L` : ""} | ${v.colWidth}px @ ${v.fontSize}] ${v.text}`
          )
        }
      } else if (verbose) {
        console.log(`OK  ${route} (${linesChecked} lines)`)
      }
    }

    // Mobile wrap/no-horizontal-scroll sanity check at 390px
    const mobileSample = [
      "/",
      "/about/",
      "/articles/",
      "/articles/model-misuse/",
      "/cases/",
      "/anatomy/",
      "/anatomy/sensitive-is-not-secret/",
      "/tech/",
    ]
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    })
    for (const route of mobileSample) {
      if (!routes.includes(route)) continue
      const loaded = cdp.once("Page.loadEventFired")
      await cdp.send("Page.navigate", {
        url: `http://127.0.0.1:${port}${route}`,
      })
      await loaded
      await new Promise((resolve) => setTimeout(resolve, 60))
      const res = await cdp.send("Runtime.evaluate", {
        returnByValue: true,
        expression: `document.documentElement.scrollWidth > window.innerWidth`,
      })
      if (res.result.value) {
        console.error(`[MOBILE OVERFLOW 390px] ${route}`)
        mobileOverflows++
      }
    }

    cdp.close()
  } finally {
    chrome.kill("SIGKILL")
    server.close()
    try {
      fs.rmSync(userDataDir, {
        recursive: true,
        force: true,
        maxRetries: 5,
        retryDelay: 50,
      })
    } catch {
      // Best-effort temp profile cleanup after Chrome exits.
    }
  }

  console.log(
    `\nChecked ${routes.length} pages (${totalLines} prose lines at 1280px): ${totalWrapped} wrapped, ${totalMulti} multi-sentence, ${mobileOverflows} mobile overflows.`
  )

  if (totalWrapped > 0 || totalMulti > 0 || mobileOverflows > 0) {
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
