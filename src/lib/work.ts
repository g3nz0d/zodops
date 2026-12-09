import { type TopicSlug, topicBySlug } from "@/lib/content"

export type CaseStudyBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | {
      type: "code"
      caption?: string
      code: string
      changedLines?: number[]
      changedNote?: string
    }
  | {
      type: "table"
      headers: string[]
      rows: string[][]
      compact?: boolean
    }
  | { type: "links"; items: { href: string; label: string; note: string }[] }

export type CaseStudy = {
  slug: string
  title: string
  excerpt: string
  description: string
  subtitle: string
  topics: TopicSlug[]
  tools: string[]
  minutes: number
  date?: string
  industry?: string
  outcome: string
  draft?: boolean
  glance: { label: string; value: string }[]
  glanceCaption?: string
  glanceHeading?: string
  related?: { href: string; label: string; note: string }[]
  body: CaseStudyBlock[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "encrypted-still-readable",
    title: "Encrypted. Still Readable.",
    excerpt:
      "The warehouse was encrypted.\nEvery analyst could still read SSNs.\nA hospital stopped moving real IDs.\nIt kept joins working without them.",
    description:
      "The warehouse was encrypted. Every analyst could still read every SSN. How a hospital tokenized patient identifiers at ingest so analysts and an AI pilot work on tokens, not patients.",
    subtitle: "Cases · Healthcare · 8 min",
    topics: ["data-security", "ai-agent-security"],
    tools: [],
    minutes: 8,
    date: "2026-10-24",
    industry: "Healthcare",
    outcome:
      "Analysts work on tokens.\nThe AI pilot does too.\nClear values go only to care roles.",
    glanceHeading: "Case summary",
    glanceCaption: "Case summary: client, trigger, constraint, decision, outcome",
    glance: [
      {
        label: "Client",
        value: "Regional hospital system, composite of programs I have worked",
      },
      {
        label: "Trigger",
        value:
          "An AI assistant pilot was about to get read access to the analytics warehouse",
      },
      {
        label: "Constraint",
        value:
          "Dashboards, models, the call center, and billing could not break",
      },
      {
        label: "Decision",
        value:
          "Tokenize patient identifiers at ingest with vaultless tokenization, and control clear access by role",
      },
      {
        label: "Outcome",
        value:
          "Analysts and the AI pilot work on tokens. Clear values go only to the roles whose job is the patient.",
      },
    ],
    related: [
      {
        href: "/anatomy/sites-read-all-is-the-index/",
        label: "Sites.Read.All Is the Index",
        note: "the same broad-grant miss, on the AI agent side.",
      },
      {
        href: "/anatomy/github-oidc-org-can-assume-prod/",
        label: "The Org Can Assume Prod",
        note: "a wide trust condition instead of a wide warehouse role.",
      },
    ],
    body: [
      {
        type: "h2",
        text: "The ask",
      },
      {
        type: "p",
        text: "The AI team wanted their assistant pilot connected to the analytics warehouse.\nStaff would ask about readmissions and capacity in plain English.\nSecurity was asked to sign off.",
      },
      {
        type: "p",
        text: "The review started with one question: who can read a patient's SSN outside the EHR?",
      },
      {
        type: "p",
        text: "The answer was \"the warehouse is encrypted.\"\nTrue, and not the question.\nA nightly job copied patient identifiers into the warehouse in clear text.\nThat included name, SSN, medical record number, date of birth, and address.\nIt also copied phone, email, and insurance member ID.\nEncryption at rest protected the disk.\nThe database decrypted on read for every analyst, data scientist, and platform admin.\nNow it would do the same for the AI pilot's service account.",
      },
      {
        type: "p",
        text: "A prompt-injected assistant would have been a patient export with a chat window.",
      },
      {
        type: "h2",
        text: "The constraints",
      },
      {
        type: "ul",
        items: [
          "Analytics could not break.\nDashboards and the readmissions model join across a dozen tables on MRN.",
          "The call center verifies callers with the last four of the SSN.",
          "Revenue cycle needs real values for claims and insurance member IDs.",
          "The EHR was off limits.\nNo changes to clinical workflows or the source system.",
          "Dev and test still needed realistic data.\nSynthetic data had been tried and never matched production.",
        ],
      },
      {
        type: "h2",
        text: "The options we weighed",
      },
      {
        type: "p",
        text: "Five approaches were on the table.\nOnly one kept joins working without putting real identifiers in the warehouse.",
      },
      {
        type: "table",
        headers: ["Option", "What it does", "Why it did or did not fit"],
        rows: [
          [
            "Encryption at rest",
            "Protects storage and backups",
            "Already in place. Does nothing about who can query.",
          ],
          [
            "Dynamic masking in the warehouse",
            "Hides values at query time",
            "Real values still land and sit in the warehouse, dev copies, and exports. One misconfigured view undoes it.",
          ],
          [
            "De-identification",
            "Strips identifiers out",
            "Breaks the call center and billing, and the readmissions model loses its join key.",
          ],
          [
            "Synthetic data",
            "Replaces production data",
            "Already tried for dev. Never matched reality, and useless for production analytics.",
          ],
          [
            "Tokenization at ingest",
            "Replaces identifiers with consistent, format-preserving tokens before they land",
            "Joins keep working on tokens. Clear values come back only for roles with detokenize permission. Chosen.",
          ],
        ],
      },
      {
        type: "h2",
        text: "What we did, in phases",
      },
      {
        type: "ol",
        items: [
          "The warehouse and the AI pilot first.\nThat is where the blast radius was largest.\nIdentifiers were tokenized in the ETL job before they reached the warehouse.\nThe AI service account was set to get nulls for every identifier.",
          "Dev and test next.\nNew copies refresh from the tokenized warehouse.\nReal patients stop appearing in lower environments.",
          "The role policy last.\nDetokenize permission was granted field by field, role by role.\nEverything started from no access in the central policy server.",
        ],
      },
      {
        type: "p",
        text: "Vaultless tokenization generates tokens with an algorithm where data is processed.\nThere is no central lookup table of real values to steal or bottleneck on.\nTwo properties carried the analytics.\nThe same input always produces the same token, so MRNs still join to MRNs.\nTokens keep the original format, so schemas and BI tools did not break.",
      },
      {
        type: "table",
        headers: ["Field", "Token type", "What stays clear", "Why"],
        rows: [
          [
            "SSN",
            "Numeric, delimiters preserved",
            "Last 4, only for roles that need it",
            "Call center verification",
          ],
          [
            "MRN",
            "Alpha-Numeric",
            "Nothing",
            "It is the join key. Consistency is all analytics needs.",
          ],
          [
            "Name",
            "Unicode",
            "Nothing",
            "No consumer in the warehouse needs it",
          ],
          [
            "Date of birth",
            "Datetime",
            "Only the date parts the model needs",
            "Readmission risk needs age, not a birthday",
          ],
          [
            "Phone, email",
            "Numeric, Email",
            "Nothing",
            "Outreach runs from the EHR, not the warehouse",
          ],
          [
            "Insurance member ID",
            "Alpha-Numeric",
            "Clear for billing roles only",
            "Claims need the real value",
          ],
        ],
      },
      {
        type: "p",
        text: "Diagnosis and procedure codes stayed in the clear.\nThey are the analytics.\nWith identifiers tokenized, a code is no longer tied to a readable name.",
      },
      {
        type: "h2",
        text: "Who sees what",
      },
      {
        type: "p",
        text: "Each role gets tokenize or detokenize permission per field.\nRoles without detokenize get a null, the token, or an error.\nMasks apply on detokenize, so a role can see the last four and nothing else.",
      },
      {
        type: "table",
        headers: ["Role", "SSN", "Name", "DOB", "Without detokenize"],
        rows: [
          [
            "BI analysts",
            "Token",
            "Token",
            "Token",
            "Token, so joins and counts still work",
          ],
          [
            "Data science (readmissions model)",
            "Token",
            "Token",
            "Partial, per the date setting",
            "Token",
          ],
          [
            "AI assistant service account",
            "None",
            "None",
            "None",
            "Null. The agent cannot return what it never receives.",
          ],
          [
            "Call center",
            "Masked, last 4",
            "Clear",
            "Clear",
            "Can detokenize: verifying the caller is the job",
          ],
          [
            "Revenue cycle",
            "Clear",
            "Clear",
            "Clear",
            "Can detokenize: claims need real values",
          ],
          [
            "Platform and DBA admins",
            "Token",
            "Token",
            "Token",
            "Token. They run the system; they do not read the patients.",
          ],
        ],
      },
      {
        type: "p",
        text: "The AI row is what got the pilot approved.\nA fooled assistant still runs as its service account.\nThat account only ever receives nulls for identifiers.",
      },
      {
        type: "code",
        caption: "Detokenize policy — AI pilot",
        changedLines: [3, 4, 5],
        changedNote:
          "marks what the assistant is allowed to see: nothing.",
        code: `{
  "role": "ai-assistant",
  "ssn": "none",
  "name": "none",
  "dob": "none"
}`,
      },
      {
        type: "h2",
        text: "What pushed back",
      },
      {
        type: "ul",
        items: [
          "**Will my dashboards break?**\nThe analysts' first question, every time.\nThe answer was a side-by-side run on tokenized data with the same counts.",
          "**Everyone wanted detokenize access.**\n\"Just in case\" requests came from every team.\nEach one needed a named job reason, or it was a no.",
          "**Free text.**\nClinical notes and comment fields carry names and numbers in prose.\nStructured tokenization does not touch them.\nThey became a separate workstream with discovery first.",
          "**Time.**\nTokenization services, field definitions, policy, and every pipeline took work.\nThis was a program measured in months, not a setting someone flipped.",
        ],
      },
      {
        type: "h2",
        text: "Where it landed",
      },
      {
        type: "ul",
        items: [
          "The AI pilot went live on tokenized data.\nIdentifiers come back as nulls.",
          "Analysts kept their dashboards and joins.\nThe readmissions model trains on tokens.",
          "Dev and test stopped holding real patients.",
          "\"Who can see a clear SSN outside the EHR?\" now has an answer by role.\nOnly the call center (masked to the last four) and revenue cycle.",
        ],
      },
      {
        type: "p",
        text: "One line stayed in every review: tokenized data is not de-identified under HIPAA.\nIt is still PHI, with a much smaller blast radius.",
      },
      {
        type: "h2",
        text: "What I would do differently",
      },
      {
        type: "ul",
        items: [
          "Start with the policy conversation, not the tooling.\nDeciding who truly needs detokenize access took longer than the engineering.",
          "Run discovery on free text in parallel, not after.\nIt was always going to be the next finding.",
          "Treat the detokenize list like any other grant.\nPut it on a quarterly review from day one.\nOtherwise it quietly grows back to \"all analysts.\"",
        ],
      },
      {
        type: "h2",
        text: "The takeaway",
      },
      {
        type: "p",
        text: "The analyst needed the join, not the patient.\nTokenize identifiers before they land.\nGive clear values only to roles whose job is the patient.\nGive the AI agent nulls.",
      },
    ],
  },
  {
    slug: "finding-shadow-ai",
    title: "Finding Shadow Assistants Before They Found Us",
    excerpt:
      "Staff sent sensitive data to AI tools.\nThat included AWS secret keys.\nI paired DSPM with endpoint and inline DLP.\nInstance policy cut noise by two-thirds.",
    description:
      "How I paired DSPM with endpoint and inline DLP to find shadow-assistant usage and leaked credentials, and cut false positives by distinguishing corporate from personal assistant instances.",
    subtitle: "Case study · Data Security · Agent Security",
    topics: ["data-security", "ai-agent-security"],
    tools: ["Cyera", "Microsoft Purview", "Zscaler"],
    minutes: 5,
    date: "2026-03-26",
    industry: "Healthcare",
    outcome: "False positives cut by two-thirds.",
    glance: [
      {
        label: "Environment",
        value: "Large healthcare enterprise, about 20,000 employees",
      },
      {
        label: "My role",
        value: "Enterprise Security Architect, lead on the program",
      },
      {
        label: "Tools",
        value:
          "Cyera (DSPM), Microsoft Purview (endpoint and Microsoft 365 DLP), Zscaler (inline DLP)",
      },
      {
        label: "Timeline",
        value: "Four months from scoping to enforcement",
      },
    ],
    body: [
      {
        type: "h2",
        text: "The problem",
      },
      {
        type: "p",
        text: "Employees adopted assistants faster than security could approve them.\nSome used the company's sanctioned enterprise assistant.\nMany used personal accounts on public assistants.\nNobody could say which ones, how often, or what data was going into them.",
      },
      {
        type: "p",
        text: "The organization needed answers to three questions:",
      },
      {
        type: "ol",
        items: [
          "Which assistants are people actually using?",
          "What sensitive data is being sent to them?",
          "How do we reduce risk without blocking the approved tools people rely on?",
        ],
      },
      {
        type: "h2",
        text: "What made it hard",
      },
      {
        type: "ul",
        items: [
          "**No single tool saw the whole picture.**\nDSPM knew where sensitive data lived, but not where it went.\nDLP saw data moving, but not which of it mattered most.",
          "**Corporate and personal accounts often shared one domain.**\nTraffic-based rules couldn't tell them apart.",
          "**Blocking everything wasn't an option.**\nThe business had approved assistants for real work.\nA heavy-handed rollout would have pushed people to unmanaged devices.",
        ],
      },
      {
        type: "h2",
        text: "What I did",
      },
      {
        type: "p",
        text: "**Connected discovery to enforcement.**\nI used Cyera to discover and classify sensitive data across cloud and SaaS stores.\nThen I aligned those classifications with Purview sensitivity labels and DLP policies.\nBoth tools finally meant the same thing by \"sensitive.\"",
      },
      {
        type: "p",
        text: "**Watched the paths data actually takes.**\nPurview covered paste and upload activity on managed devices.\nZscaler covered inline traffic to assistant applications.\nTogether they showed which assistants were in use and what was being sent.",
      },
      {
        type: "p",
        text: "**Ran in audit mode first.**\nBefore enforcing anything, I ran the policies in monitor-only mode.\nThat measured what they would catch and how much of it was noise.",
      },
      {
        type: "p",
        text: "**Rebuilt policy around instance, not destination.**\nEarly results were dominated by false positives from approved assistant use.\nI changed policy to key on instance (corporate tenant versus personal account).\nIt also keyed on data class instead of the assistant service's domain.",
      },
      {
        type: "p",
        text: "**Treated credentials as their own class.**\nCredentials got the strictest rule: blocked everywhere, even in approved tools.\nLeaked keys were handed off for rotation.",
      },
      {
        type: "code",
        caption: "DLP action — credentials",
        changedLines: [3, 4],
        changedNote:
          "marks the rule that does not change by tenant: credentials are blocked everywhere.",
        code: `{
  "dataClass": "credentials",
  "corporateTenant": "block",
  "personalAccount": "block"
}`,
      },
      {
        type: "h2",
        text: "What we found",
      },
      {
        type: "ul",
        items: [
          "**Shadow-assistant usage was broader than expected.**\nEight assistant applications were in use, most of them unsanctioned.",
          "**Sensitive data was leaving through prompts and pastes.**\nThat included patient-adjacent records, internal protocols, and engineering config.",
          "**The most serious findings were credentials.**\nAWS secret keys and other secrets were being pasted into chats.\nUsually it was engineers debugging an error with logs or config files.",
        ],
      },
      {
        type: "h2",
        text: "Results",
      },
      {
        type: "ul",
        items: [
          "**False positives dropped by about two-thirds.**\nThat happened once policy split the corporate tenant from personal accounts.",
          "**Leaked credentials were deactivated within hours.**\nA defined response handled it: confirm the IAM user, disable, rotate, delete.",
          "**Most flagged users moved to the sanctioned assistant.**\nAn in-the-moment coaching prompt beat a ticket two days later.",
          "**Leadership got the first complete inventory of assistant usage.**\nIt showed every tool across the company, approved or not.",
        ],
      },
      {
        type: "h2",
        text: "What I'd do differently",
      },
      {
        type: "p",
        text: "**Align data classifications across tools on day one.**\nWe spent time reconciling DSPM categories with DLP labels after launch.\nAgreeing on a shared set of data classes first would have saved weeks.",
      },
      {
        type: "p",
        text: "**Build the credential response before turning on detection.**\nFinding leaked keys is only useful if rotating them is fast.\nThat process should exist before the first alert fires.",
      },
      {
        type: "h2",
        text: "Related reading",
      },
      {
        type: "links",
        items: [
          {
            href: "/articles/dspm-dlp-shadow-ai-leaks/",
            label: "The Paste Is the Leak",
            note: "DSPM, DLP, and policy design for shadow assistants.",
          },
          {
            href: "/articles/data-security-shadow-data-inventory/",
            label: "Find It Before You Label It",
            note: "why inventory comes before classification.",
          },
        ],
      },
    ],
  },
  {
    slug: "the-deny-still-held",
    title: "The Deny Still Held",
    excerpt:
      "A weekend admin grant outlived the move.\nThe SCP still kept CloudTrail on.\nIt could not stop an external bucket.\nI added RCPs for the data path.",
    description:
      "How I used SCPs as a ceiling that still holds when IAM is wrong, then paired them with resource control policies after a bucket trusted an account outside the organization.",
    subtitle: "Case study · Cloud Security",
    topics: ["cloud-security"],
    tools: ["AWS Organizations", "CloudTrail", "AWS Config", "GuardDuty"],
    minutes: 5,
    date: "2026-05-20",
    industry: "Financial services",
    outcome:
      "SCPs cap identity grants.\nRCPs cap the data path.",
    glance: [
      {
        label: "Environment",
        value: "Multi-account AWS organization, financial services, about 8,000 employees",
      },
      {
        label: "My role",
        value: "Enterprise Security Architect, one of two engineers on the cloud program",
      },
      {
        label: "Tools",
        value:
          "AWS Organizations (SCPs and RCPs), CloudTrail, Config, GuardDuty",
      },
      {
        label: "Timeline",
        value: "Three months from inventory to org-wide guardrails",
      },
    ],
    body: [
      {
        type: "h2",
        text: "The problem",
      },
      {
        type: "p",
        text: "The platform team reviewed IAM policies carefully inside each account.\nThey treated the organization-level deny as a footnote.\nMember accounts could still leave the organization.\nSecurity services could still be turned off in an account that had drifted.\nA migration weekend left AdministratorAccess on a deploy role Monday morning.",
      },
      {
        type: "p",
        text: "The org needed a ceiling that still held when someone attached broad IAM.\nIt also needed to stop pretending that ceiling was the whole data perimeter.",
      },
      {
        type: "h2",
        text: "What made it hard",
      },
      {
        type: "ul",
        items: [
          "**SCPs only constrain principals in member accounts.**\nThey don't stop a bucket or KMS policy from trusting an outside account.",
          "**SCPs don't apply to the management account.**\nIdentities there, including root, sit outside the ceiling.\nWorkloads had been run there \"just for bootstrap.\"",
          "**A useful guardrail still leaves a path for security operators.**\nA blanket deny on CloudTrail, Config, and GuardDuty locks out the team running them.",
        ],
      },
      {
        type: "h2",
        text: "What I did",
      },
      {
        type: "p",
        text: "**Wrote the deny as a ceiling, not a room.**\nThe guardrail SCP kept security logging and detection on.\nNo one in a member account could stop CloudTrail, Config, or GuardDuty.\nIt also blocked leaving the organization.\nAn explicit SCP deny overrides any allow in a member account, including root.",
      },
      {
        type: "p",
        text: "**Denied the regions the company doesn't use.**\nA region deny must exempt global services like IAM, Organizations, and CloudFront.\nThey run through a single region, so denying it breaks them in every account.",
      },
      {
        type: "p",
        text: "**Left a named exception for security operators.**\nThe SCP used ArnNotLike so SecurityAdmin could manage protected services.\nEveryone else hit the ceiling.",
      },
      {
        type: "code",
        caption: "SCP — SecurityAdmin exception",
        changedLines: [5],
        changedNote:
          "marks the named role that can still operate logging.\nEveryone else hits the deny.",
        code: `{
  "Condition": {
    "ArnNotLike": {
      "aws:PrincipalArn":
        "arn:aws:iam::*:role/SecurityAdmin"
    }
  }
}`,
      },
      {
        type: "p",
        text: "**Paired SCPs with resource control policies on data accounts.**\nWe found a migration bucket that trusted an account outside the organization.\nI added RCPs on supported services to block grants to external principals.",
      },
      {
        type: "code",
        caption: "RCP — keep data inside the organization",
        changedLines: [4],
        changedNote:
          "marks the condition a bucket policy cannot override.",
        code: `{
  "Condition": {
    "StringNotEqualsIfExists": {
      "aws:PrincipalOrgID": "o-xxxxxxxxxx"
    }
  }
}`,
      },
      {
        type: "p",
        text: "**Moved bootstrap work out of the management account.**\nSCPs and RCPs don't apply there, so anything like a workload came out.",
      },
      {
        type: "h2",
        text: "What we found",
      },
      {
        type: "ul",
        items: [
          "**The weekend admin grant was still attached.**\nThe SCP held: the role couldn't stop CloudTrail or leave the org.\nIt could still read any bucket whose policy didn't block it.\nSCPs are guardrails, not a list of every sensitive read.",
          "**A migration bucket policy trusted an external account.**\nThe SCP never saw that grant.\nIdentity policies constrain principals you own.\nResource policies can invite principals you don't.",
          "**The management account had more than break-glass in it.**\nTwo CI roles and a leftover sandbox had been created there for convenience.",
        ],
      },
      {
        type: "h2",
        text: "Results",
      },
      {
        type: "ul",
        items: [
          "**Leave-org, security-tooling, and region denials applied to every member account.**\nA documented SecurityAdmin exception stayed in place.",
          "**RCPs landed on the accounts that hold customer data.**\nA bucket policy can no longer quietly grant access outside the org.",
          "**The AdministratorAccess grant came off the deployment role.**\nIAM review started treating the SCP as the first read, not the last.",
          "**Leadership got a one-page picture of the data perimeter.**\nSCPs cover identities, RCPs cover resources, and the management account sits outside.",
        ],
      },
      {
        type: "h2",
        text: "What I'd do differently",
      },
      {
        type: "p",
        text: "**Inventory resource policies in the same week as SCPs.**\nWe found the external bucket after identity guardrails were already in review.\nThe data-perimeter model treats those as a set.",
      },
      {
        type: "p",
        text: "**Test the SecurityAdmin exception in a non-prod account first.**\nA deny that locks your own security team out of logging is worse than no deny.\nThe exception is part of the design, not a hotfix.",
      },
      {
        type: "h2",
        text: "Related reading",
      },
      {
        type: "links",
        items: [
          {
            href: "/articles/scp-deny-is-the-perimeter/",
            label: "The Deny Is the Perimeter",
            note: "why org-level deny is the ceiling, and why it needs RCPs.",
          },
          {
            href: "/articles/azure-owner-means-root/",
            label: "Owner Means Root",
            note: "the Azure version of standing privilege that outlives an incident.",
          },
        ],
      },
    ],
  },
  {
    slug: "the-owners-who-were-not-people",
    title: "The Owners Who Were Not People",
    excerpt:
      "One subscription had four Owners.\nThree of them were not people.\nPIM could cover the human.\nIt could not cover the rest.",
    description:
      "How I inventoried standing Azure Owner across an Entra tenant, left MS-PIM alone, and moved humans to PIM while tightening the identities PIM cannot cover.",
    subtitle: "Case study · Cloud Security",
    topics: ["cloud-security"],
    tools: ["Azure CLI", "Microsoft Entra PIM", "Azure Lighthouse"],
    minutes: 5,
    date: "2026-08-18",
    industry: "Manufacturing",
    outcome:
      "Standing human Owner hit zero.\nPipelines moved to federation.",
    glance: [
      {
        label: "Environment",
        value: "Multi-subscription Azure tenant, manufacturing, about 12,000 employees",
      },
      {
        label: "My role",
        value: "Enterprise Security Architect, lead on the identity review",
      },
      {
        label: "Tools",
        value:
          "Azure CLI, Microsoft Entra Privileged Identity Management, Azure Lighthouse",
      },
      {
        label: "Timeline",
        value: "Ten weeks from inventory to standing-access removal",
      },
    ],
    body: [
      {
        type: "h2",
        text: "The problem",
      },
      {
        type: "p",
        text: "Owner looks like just another Azure role.\nAt a subscription it is root for everything underneath it.\nThat includes the right to grant roles to anyone else.\nUser Access Administrator cannot change those resources directly.\nIt can assign itself Owner.\nSo it is Owner with one extra step.",
      },
      {
        type: "p",
        text: "The tenant had standing assignments of both: always on, no request, no expiry.\nNobody had a complete list.\nA command covering one subscription had been treated as the inventory.",
      },
      {
        type: "h2",
        text: "What made it hard",
      },
      {
        type: "ul",
        items: [
          "**PIM fits people, not pipelines.**\nYou cannot make a service principal or managed identity eligible for an Azure role.\nThey cannot complete an activation flow.",
          "**Root depends on scope.**\nOwner on a resource group is root for that group.\nOwner at the tenant root management group is root for all of Azure.\nSaying \"Owner means root\" without scope misses the assignment that matters.",
          "**A naive tenant-root query looks clean and is wrong.**\nListing assignments at scope \"/\" only works if elevate access is already on.\nFor everyone else it errors or returns nothing, looking like zero root grants.",
        ],
      },
      {
        type: "h2",
        text: "What I did",
      },
      {
        type: "p",
        text: "**Inventoried every Enabled subscription in the tenant.**\nI looped az account list filtered to this tenant and Enabled subscriptions.\nThen I listed Owner and User Access Administrator with --all and --include-inherited.\nThat surfaces management-group grants without querying tenant root.",
      },
      {
        type: "code",
        caption: "Azure CLI — tenant-wide Owner inventory",
        changedLines: [1, 2],
        changedNote:
          "marks inherited assignments and the two roles a single-subscription command would miss.",
        code: `az role assignment list --all --include-inherited \\
  --query "[?roleDefinitionName=='Owner' || roleDefinitionName=='User Access Administrator']"`,
      },
      {
        type: "p",
        text: "**Left MS-PIM alone.**\nMicrosoft's MS-PIM service principal holds User Access Administrator.\nThat lets Privileged Identity Management manage Azure resource roles.\nDeleting that assignment would have broken PIM.\nConfirm the display name before you treat a service principal as a finding.",
      },
      {
        type: "p",
        text: "**Moved humans to just-in-time.**\nStanding Owner for people became PIM-eligible assignments.\nActivations now require approval, an audit trail, and phishing-resistant MFA.",
      },
      {
        type: "p",
        text: "**Treated workload identities as a different control.**\nPipeline service principals moved off client secrets onto workload identity federation.\nThey also dropped to a narrower role than Owner.\nVendor Lighthouse grants were scoped and time-boxed instead of standing.",
      },
      {
        type: "p",
        text: "**Turned off leftover elevate access.**\nA Global Admin flipped \"Access management for Azure resources\" to Yes during cleanup.\nThey never flipped it back.\nThat setting is Owner for the whole tenant for as long as it stays on.",
      },
      {
        type: "h2",
        text: "What we found",
      },
      {
        type: "ul",
        items: [
          "**Four standing Owners sat on a single subscription.**\nOne was a platform engineer from an outage two years ago.\nTwo more were a vendor deployment identity and a pipeline with a stored secret.\nThe fourth was a Global Administrator with elevate access still on.",
          "**Three of the four were not people.**\nPIM could cover one of them.\nThe other three needed a different control.",
          "**Old Lighthouse grants still held subscription Owner.**\nThey outlived a prior managed-service engagement.",
        ],
      },
      {
        type: "h2",
        text: "Results",
      },
      {
        type: "ul",
        items: [
          "**Standing human Owner went to zero on production subscriptions.**\nActivations now go through PIM.",
          "**Pipeline identities dropped from Owner to a scoped deployment role.**\nThey now authenticate with federation instead of a stored secret.",
          "**The elevate-access setting was turned off.**\nSign-in to the break-glass path is monitored.",
          "**The inventory script became a recurring control, not a one-off cleanup.**\nNew standing Owner in an Enabled subscription shows up on the next run.",
        ],
      },
      {
        type: "h2",
        text: "What I'd do differently",
      },
      {
        type: "p",
        text: "**Start with the identities PIM cannot cover.**\nThe human Owner was the easy conversation.\nThe pipeline and vendor grant still held standing root after the first pass.",
      },
      {
        type: "p",
        text: "**Document MS-PIM before the first removal.**\nSomeone will flag that User Access Administrator service principal.\nWithout written context, it gets deleted alongside the real findings.",
      },
      {
        type: "h2",
        text: "Related reading",
      },
      {
        type: "links",
        items: [
          {
            href: "/articles/azure-owner-means-root/",
            label: "Owner Means Root",
            note: "standing Owner, PIM gaps, and non-human identities.",
          },
          {
            href: "/articles/scp-deny-is-the-perimeter/",
            label: "The Deny Is the Perimeter",
            note: "the AWS ceiling that holds when a standing grant appears.",
          },
        ],
      },
    ],
  },
]

export const publishedCaseStudies = caseStudies.filter((study) => !study.draft)

function compareCaseStudies(a: CaseStudy, b: CaseStudy) {
  if (a.date && b.date) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0
  }
  if (a.date) return -1
  if (b.date) return 1
  return 0
}

export function isCasesVisible(): boolean {
  return (
    process.env.NODE_ENV === "development" || publishedCaseStudies.length > 0
  )
}

export function visibleCaseStudies(): CaseStudy[] {
  const studies =
    process.env.NODE_ENV === "development" ? caseStudies : publishedCaseStudies
  return [...studies].sort(compareCaseStudies)
}

export function casesByTopic(slug: TopicSlug): CaseStudy[] {
  return visibleCaseStudies().filter((study) => study.topics.includes(slug))
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug)
}

export function canViewCaseStudy(study: CaseStudy): boolean {
  return !study.draft || process.env.NODE_ENV === "development"
}

export function primaryTopic(study: CaseStudy) {
  return topicBySlug(study.topics[0] ?? "data-security")
}
