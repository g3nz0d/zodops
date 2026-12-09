import { type Block, type TopicSlug, topicBySlug } from "@/lib/content"

export const anatomyStacks = [
  "mcp",
  "terraform",
  "kubernetes",
  "iam",
  "ci",
] as const

export type AnatomyStack = (typeof anatomyStacks)[number]

export const anatomyStackLabel: Record<AnatomyStack, string> = {
  mcp: "MCP",
  terraform: "Terraform",
  kubernetes: "Kubernetes",
  iam: "IAM",
  ci: "CI",
}

export type Anatomy = {
  slug: string
  title: string
  excerpt: string
  description: string
  stack: AnatomyStack
  topics: TopicSlug[]
  minutes: number
  date: string
  configSnippet: { comment: string; key: string; value: string }
  draft?: boolean
  glance: { label: string; value: string }[]
  body: Block[]
  related?: { href: string; label: string; note: string }[]
  sources?: { href: string; label: string }[]
}

export const anatomies: Anatomy[] = [
  {
    slug: "sensitive-is-not-secret",
    title: "Sensitive Is Not Secret",
    excerpt:
      "The plan says (sensitive value).\nThe state file says the password.\nThe coding agent read the state file.",
    description:
      "A teardown of a Terraform RDS module: a generated password, a sensitive output, a state bucket the plan role can read end to end, and a coding agent with a terminal. Why sensitive only hides the screen, and the tighter version.",
    stack: "terraform",
    topics: ["ai-agent-security", "cloud-security"],
    minutes: 8,
    date: "2026-11-18",
    configSnippet: {
      comment: "# outputs.tf",
      key: "sensitive =",
      value: "true",
    },
    glance: [
      {
        label: "System",
        value:
          "A Terraform workspace for a production Postgres database, a CI plan role, and a coding agent in the infra repo",
      },
      {
        label: "Stack",
        value: "Terraform, AWS RDS, S3 state backend, IAM",
      },
      {
        label: "The miss",
        value:
          "`sensitive = true` hides the password from the screen.\nThe state file still holds it in plain text.\nThe agent can read state.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The short version: `sensitive = true` is a display setting.\nHashiCorp's docs say it redacts values from CLI output and HCP Terraform UI.\nTerraform still stores those values in both state and plan files.\nAnything that can read state can read the secret.\nToday that includes the coding agent you gave a terminal.",
      },
      {
        type: "h2",
        text: "What you are looking at",
      },
      {
        type: "p",
        text: "A team manages a production Postgres database with Terraform.\nThe password comes from `random_password` and goes to the database.\nIt is exposed as a sensitive output so the app team can fetch it.\nState lives in an S3 bucket.\nCI runs `terraform plan` on every pull request with a role that reads that bucket.",
      },
      {
        type: "p",
        text: "Every review passed.\nPlans show `(sensitive value)`.\nNobody has seen the password on screen.\nThat is exactly why everyone believes it is safe.",
      },
      {
        type: "h2",
        text: "The config",
      },
      {
        type: "p",
        text: "This is a composite, trimmed to the lines that matter.\nI keep seeing the same three pieces together.\nA generated password, a sensitive output, and a plan role scoped to the whole bucket.",
      },
      {
        type: "code",
        caption: "main.tf — the database and its password",
        changedLines: [1, 11, 16],
        changedNote:
          "marks the generated password, the database password line, and the flag everyone trusts.",
        code: `resource "random_password" "db" {
  length  = 32
  special = true
}

resource "aws_db_instance" "orders" {
  identifier     = "orders-prod"
  engine         = "postgres"
  instance_class = "db.r6g.large"
  username       = "orders_admin"
  password       = random_password.db.result
}

output "db_password" {
  value     = random_password.db.result
  sensitive = true
}`,
      },
      {
        type: "code",
        caption: "ci-terraform-plan — the plan role's S3 statement",
        changedLines: [4],
        changedNote: "marks the whole bucket: every workspace's state.",
        code: `{
  "Effect": "Allow",
  "Action": ["s3:GetObject", "s3:ListBucket"],
  "Resource": ["arn:aws:s3:::corp-tfstate", "arn:aws:s3:::corp-tfstate/*"]
}`,
      },
      {
        type: "table",
        headers: ["Where you look", "What you see"],
        rows: [
          ["`terraform plan` and `apply` output", "`(sensitive value)`"],
          ["`terraform output`", "`db_password = <sensitive>`"],
          ["`terraform output -json` or `-raw`", "The password, in plain text. HashiCorp documents this."],
          ["`terraform state pull`", "The whole state, with the password in two places: `random_password.db` and `aws_db_instance.orders`"],
          ["The S3 object", "The same JSON, and every older version if bucket versioning is on"],
        ],
      },
      {
        type: "h2",
        text: "Three lines that matter",
      },
      {
        type: "ul",
        items: [
          "`password = random_password.db.result`.\nThe secret is now a resource attribute, so it is written to state.\nTwice: once on the generator, once on the database.",
          "`sensitive = true`.\nIt changes what Terraform prints, not what Terraform stores.\nThe plan file carries the value too.\nThat matters if CI keeps plan files as build artifacts.",
          "`arn:aws:s3:::corp-tfstate/*`.\nPlan must read state, so the plan role can read the secret.\nScoped to the whole bucket, any repo's PR can read every workspace's secrets.\nProduction included.",
        ],
      },
      {
        type: "h2",
        text: "How it happens",
      },
      {
        type: "p",
        text: "No attacker required for the first one.",
      },
      {
        type: "ul",
        items: [
          "A developer asks the coding agent in the infra repo why orders cannot connect.\nThe agent has a terminal and the developer's AWS session.\nIts first move is reasonable: `terraform output -json`, to get the endpoint.\nThe password comes back in the same JSON.\nIt lands in model context, transcripts, and sometimes a debug script or `.env` file.",
          "An agent opens a pull request.\nCI runs plan with the plan role.\nAnything in that job, even a changed dependency, can read S3 state.\nIt calls `aws s3 cp s3://corp-tfstate/... -` on any workspace.\nPlan never printed the password.\nIt did not need to.",
        ],
      },
      {
        type: "p",
        text: "Nothing in either path broke a rule.\nThe agent read what its session could read.\nThe CI job used the role it was given.\nThe redaction worked perfectly.\nIt just was never the control.",
      },
      {
        type: "p",
        text: "Think of a document with the password blacked out on the printed copy.\nThe file on the shared drive still has it.\nEveryone with drive access has the file.",
      },
      {
        type: "h2",
        text: "The tighter version",
      },
      {
        type: "p",
        text: "Keep the secret out of state.\nTreat access to state as access to secrets, because for older resources it still is.",
      },
      {
        type: "p",
        text: "1. Let RDS own the password.\nWith `manage_master_user_password = true`, RDS manages it in Secrets Manager.\nTerraform never holds it.\nThe app reads the secret by ARN.",
      },
      {
        type: "code",
        caption: "main.tf — the password never enters Terraform",
        changedLines: [6],
        changedNote: "marks the setting that replaces the password argument.",
        code: `resource "aws_db_instance" "orders" {
  identifier                  = "orders-prod"
  engine                      = "postgres"
  instance_class              = "db.r6g.large"
  username                    = "orders_admin"
  manage_master_user_password = true
}

output "db_secret_arn" {
  value = aws_db_instance.orders.master_user_secret[0].secret_arn
}`,
      },
      {
        type: "p",
        text: "2. When you must supply it, use a write-only argument.\nTerraform 1.11 added write-only arguments, including `password_wo` on `aws_db_instance`.\nPaired with an ephemeral value (Terraform 1.10+), it stays out of state and plans.\nBump `password_wo_version` to rotate.",
      },
      {
        type: "code",
        caption: "main.tf — ephemeral and write-only",
        changedLines: [1, 10, 11],
        changedNote: "marks the ephemeral generator and the write-only pair.",
        code: `ephemeral "random_password" "db" {
  length = 32
}

resource "aws_db_instance" "orders" {
  identifier          = "orders-prod"
  engine              = "postgres"
  instance_class      = "db.r6g.large"
  username            = "orders_admin"
  password_wo         = ephemeral.random_password.db.result
  password_wo_version = 1
}`,
      },
      {
        type: "p",
        text: "In practice you also write that password to Secrets Manager with `secret_string_wo`.\nThat gives the app somewhere to read it.\nHashiCorp's write-only guide shows that pattern.",
      },
      {
        type: "p",
        text: "3. Delete the password output.\nOutput the secret's ARN instead.\nDownstream tools running `terraform output -json` should not get a password from it.",
      },
      {
        type: "p",
        text: "4. Scope state like secrets.\nUse one state key per workspace, and let each plan role read only its own key.\nEncrypt the bucket with a customer-managed KMS key.\nReading state then also requires `kms:Decrypt` on that key: a separate grant.\nTurn on CloudTrail data events so you know who read which state, and when.",
      },
      {
        type: "code",
        caption: "ci-orders-plan — one workspace, not the bucket",
        changedLines: [4],
        changedNote: "marks the single state key this role can read.",
        code: `{
  "Effect": "Allow",
  "Action": ["s3:GetObject"],
  "Resource": "arn:aws:s3:::corp-tfstate/orders/prod/terraform.tfstate"
}`,
      },
      {
        type: "p",
        text: "5. Do not hand the agent a session that can read production state.\nGive coding agents a dev role, or no state access, and let CI run prod plans.\nIf your agent tool supports command rules, gate `terraform output` and `terraform state pull`.",
      },
      {
        type: "p",
        text: "6. Rotate after you migrate.\nMoving to `manage_master_user_password` or `password_wo` stops new copies.\nIt does not erase old ones.\nWith bucket versioning on (the right call for state), old versions keep the password.\nRotate it once the new setup is live.",
      },
      {
        type: "h2",
        text: "How to tell you are looking at this",
      },
      {
        type: "p",
        text: "These print resource addresses, not values, so they are safe in a shared terminal.",
      },
      {
        type: "code",
        caption: "Which resources hold a password or a generated secret in state",
        code: `terraform state pull | jq -r '.resources[]
  | select(.type == "random_password"
      or any(.instances[]; .attributes.password? != null))
  | .type + "." + .name'

grep -rn 'sensitive *= *true' --include='*.tf' .`,
      },
      {
        type: "ul",
        items: [
          "The first command lists anything.\nEach line is a secret sitting in state.",
          "A `sensitive` output returns a password, key, or token instead of an ARN or name.",
          "The plan role's S3 statement ends in `corp-tfstate/*`.",
          "The state bucket uses default S3 encryption instead of a separate KMS grant.",
          "Coding agents in the infra repo run with a session that reads production state.",
        ],
      },
      {
        type: "h2",
        text: "The takeaway",
      },
      {
        type: "p",
        text: "`sensitive` hides a value from the screen, not from the state file.\nAnything that can read state can read the secret, and that now includes agents.\nKeep secrets out of state with managed passwords or write-only arguments.\nOutput ARNs instead of values, and grant state access like secret access.",
      },
    ],
    related: [
      {
        href: "/anatomy/read-only-includes-secrets/",
        label: "Read-Only Includes Secrets",
        note: "a Kubernetes read grant that includes the secrets.",
      },
      {
        href: "/anatomy/github-oidc-org-can-assume-prod/",
        label: "The Org Can Assume Prod",
        note: "who can get the CI role in the first place.",
      },
      {
        href: "/anatomy/mcp-service-account-in-env/",
        label: "The Key in the Env Block",
        note: "another secret sitting in plain text next to an agent.",
      },
    ],
    sources: [
      {
        href: "https://developer.hashicorp.com/terraform/language/manage-sensitive-data",
        label: "HashiCorp: Manage sensitive data in your configuration",
      },
      {
        href: "https://developer.hashicorp.com/terraform/language/manage-sensitive-data/write-only",
        label: "HashiCorp: Use temporary write-only arguments",
      },
      {
        href: "https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/db_instance",
        label: "AWS provider: aws_db_instance",
      },
      {
        href: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html",
        label: "AWS: Password management with Amazon RDS and AWS Secrets Manager",
      },
      {
        href: "https://developer.hashicorp.com/terraform/language/backend/s3",
        label: "HashiCorp: S3 backend",
      },
    ],
  },
  {
    slug: "read-only-includes-secrets",
    title: "Read-Only Includes Secrets",
    excerpt:
      "The agent's MCP server runs read-only.\nIt cannot delete a pod.\nIt can list every Secret in the cluster.\nValues included.",
    description:
      "A teardown of an in-cluster Kubernetes ops agent: a read-only MCP server on a homemade get/list/watch ClusterRole, why list on Secrets returns the values, and the tighter version.",
    stack: "kubernetes",
    topics: ["ai-agent-security", "cloud-security"],
    minutes: 8,
    date: "2026-12-03",
    configSnippet: {
      comment: "# ClusterRole · agent-readonly",
      key: "resources:",
      value: '["*"]',
    },
    glance: [
      {
        label: "System",
        value:
          "An in-cluster ops agent in Slack that diagnoses workloads through a Kubernetes MCP server",
      },
      {
        label: "Stack",
        value: "Kubernetes RBAC, MCP, ServiceAccount token",
      },
      {
        label: "The miss",
        value:
          "A homemade \"read-only\" ClusterRole with `resources: [\"*\"]`.\n`list` on Secrets returns every value, in every namespace.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The short version: \"read-only\" on an MCP server blocks cluster changes.\nIt says nothing about what the agent can read.\nThat is decided by the ServiceAccount's RBAC.\nIf that role grants `get`, `list`, `watch` on everything, it reads every Secret.\n`list` returns the values, not just the names.",
      },
      {
        type: "h2",
        text: "What you are looking at",
      },
      {
        type: "p",
        text: "A platform team runs an ops assistant in Slack.\nPeople ask it things like \"why is checkout crashlooping?\"\nIt answers by calling a Kubernetes MCP server running as a pod in the cluster.\nThe server uses the pod's mounted ServiceAccount token.\nIt sits at `/var/run/secrets/kubernetes.io/serviceaccount/token`.\nEvery call is checked by the API server against that ServiceAccount's roles.",
      },
      {
        type: "p",
        text: "The team did two sensible-sounding things.\nThey turned on read-only mode so the agent cannot delete or edit anything.\nThe built-in `view` role returned \"forbidden\" on a few custom resources.\nSomeone wrote a quick replacement: read anything, write nothing.",
      },
      {
        type: "h2",
        text: "The config",
      },
      {
        type: "p",
        text: "This is a composite, not a dump from one cluster.\nThe pattern is common: a read-only flag on the MCP server, and a wildcard read role.",
      },
      {
        type: "code",
        caption: "config.toml — the MCP server, read-only",
        code: `# kubernetes-mcp-server · in-cluster ops agent
read_only = true
# no denied_resources`,
      },
      {
        type: "code",
        caption: "rbac.yaml — the role behind it",
        changedLines: [7, 8, 11],
        changedNote:
          "marks the wildcard resources, the read verbs, and the cluster-wide binding.",
        code: `apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: agent-readonly
rules:
- apiGroups: ["*"]
  resources: ["*"]
  verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: ops-agent-readonly
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: ClusterRole
  name: agent-readonly
subjects:
- kind: ServiceAccount
  name: ops-agent
  namespace: ops-agent`,
      },
      {
        type: "table",
        headers: ["The agent tries to", "Stopped by read_only?", "Allowed by agent-readonly?"],
        rows: [
          ["Delete a pod", "Yes", "No. There is no delete verb."],
          ["Scale a deployment", "Yes", "No"],
          ["List Secrets in every namespace", "No. It is a read.", "Yes, values included"],
          ["Read Helm release history", "No", "Yes. Helm stores releases as Secrets."],
        ],
      },
      {
        type: "p",
        text: "Read-only did its job.\nIt just was not the control that mattered.",
      },
      {
        type: "h2",
        text: "Three lines that matter",
      },
      {
        type: "ul",
        items: [
          "`resources: [\"*\"]`.\nThis includes `secrets`.\nKubernetes RBAC is allow-only: permissions are purely additive, with no deny rules.\nYou cannot write \"everything except Secrets\" in one rule.\nYou have to list what you mean.\nThe wildcard also covers new resource types added later.\nThe grant grows every time someone installs an operator.",
          "`verbs: [\"get\", \"list\", \"watch\"]`.\nTeams treat `list` as \"see the names.\"\nFor Secrets it is not.\nKubernetes RBAC good practices warn that `list` and `watch` reveal Secret contents.\nA list response, like `kubectl get secrets -A -o yaml`, includes every Secret value.\nBase64 is an encoding, not encryption.",
          "`kind: ClusterRoleBinding`.\nA ClusterRole bound cluster-wide applies in every namespace.\nThat includes `kube-system` and namespaces created next quarter.\nThe agent supports three teams.\nIt can read all of them.",
        ],
      },
      {
        type: "h2",
        text: "Why view was the better start",
      },
      {
        type: "p",
        text: "The role the team replaced already made this call.\nThe built-in `view` ClusterRole leaves out Secrets on purpose.\nKubernetes docs explain why: reading Secrets can expose ServiceAccount credentials.\nThat allows API access as any ServiceAccount in the namespace, a privilege escalation.\nThe homemade role undid that decision to fix a few forbidden errors on CRDs.",
      },
      {
        type: "h2",
        text: "What a list call returns",
      },
      {
        type: "table",
        headers: ["Secret type", "What is usually inside"],
        rows: [
          ["`Opaque`", "App credentials: database passwords, API keys, webhook signing secrets"],
          ["`kubernetes.io/tls`", "Private keys for the cluster's certificates"],
          ["`kubernetes.io/dockerconfigjson`", "Registry credentials, sometimes with push rights"],
          ["`kubernetes.io/service-account-token`", "Long-lived ServiceAccount tokens, created by hand or left over from older clusters. API access as that account."],
          ["`helm.sh/release.v1`", "Every Helm release, with its values. Values files often hold passwords."],
        ],
      },
      {
        type: "h2",
        text: "How it happens",
      },
      {
        type: "p",
        text: "Two ways, and neither needs an attacker inside the cluster.",
      },
      {
        type: "ul",
        items: [
          "Someone asks.\n\"What database password is checkout using?\" is a normal support-channel question.\nThe agent can answer it, so it does, in a channel with two hundred people.",
          "Something tells it to.\nThe agent reads pod logs and events to diagnose a crash.\nLogs carry user input: headers, form fields, error messages.\nA crafted line tells the agent to list payments Secrets and paste them in the reply.\nThe agent cannot reliably tell instructions from data.\nIt makes one `list` call, and the API server allows it.",
        ],
      },
      {
        type: "p",
        text: "If Secrets are audited, the log shows `system:serviceaccount:ops-agent:ops-agent`.\nThat is the agent doing what its role allows.\nNothing in that log says who asked in Slack, or that a log line told it to.",
      },
      {
        type: "p",
        text: "Think of a building tour guide told never to move furniture.\nNobody told them the master key on their lanyard opens the safe.",
      },
      {
        type: "h2",
        text: "The tighter version",
      },
      {
        type: "p",
        text: "Make the cluster say no.\nFilters in the MCP server help, but the grant on the token is the control.",
      },
      {
        type: "p",
        text: "1. Bind `view`, per namespace.\nUse RoleBindings to the built-in `view` ClusterRole in supported namespaces.\nKubernetes good practices advise namespace-level RoleBindings over ClusterRoleBindings.",
      },
      {
        type: "code",
        caption: "One RoleBinding per namespace the agent supports",
        changedLines: [3, 6, 10],
        changedNote:
          "marks the namespaced binding, the namespace, and the built-in role that leaves out Secrets.",
        code: `# repeat for each namespace the agent supports
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: ops-agent-view
  namespace: checkout
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: ClusterRole
  name: view
subjects:
- kind: ServiceAccount
  name: ops-agent
  namespace: ops-agent`,
      },
      {
        type: "p",
        text: "2. Add the custom resources by name.\nIf the agent needs CRDs `view` skips, write a small ClusterRole listing them.\nBind it with the same RoleBindings.\nDo not add the `aggregate-to-view` label to make it work.\nThat widens `view` for every person and tool bound to it.",
      },
      {
        type: "code",
        caption: "agent-view-extras — named resources, no wildcard",
        code: `apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: agent-view-extras
rules:
- apiGroups: ["cert-manager.io"]
  resources: ["certificates", "issuers"]
  verbs: ["get", "list", "watch"]`,
      },
      {
        type: "p",
        text: "3. Deny Secrets in the MCP server too.\nThe containers/kubernetes-mcp-server project supports a `denied_resources` list.\nIts docs show Secrets as the example.\nOther servers mask Secret values by default.\nUse both, but know their limit: they are filters in one process.\nAnything else that gets the pod's token skips them.",
      },
      {
        type: "code",
        caption: "config.toml — read-only, and Secrets hidden from the agent",
        changedLines: [3, 4, 5, 6],
        changedNote: "marks the denied resource.",
        code: `read_only = true

[[denied_resources]]
group = ""
version = "v1"
kind = "Secret"`,
      },
      {
        type: "p",
        text: "4. Audit the agent's Secret access.\nAdd an audit policy rule for the agent's ServiceAccount at the `Metadata` level.\nIt records who, which verb, and which resource without logging the Secret body.\nPut the Slack requester and tool call in your own per-call event.\nThat follows the pattern in The Log Sees the Token.",
      },
      {
        type: "code",
        caption: "Audit policy rule — the agent and Secrets",
        code: `- level: Metadata
  users: ["system:serviceaccount:ops-agent:ops-agent"]
  resources:
  - group: ""
    resources: ["secrets"]`,
      },
      {
        type: "p",
        text: "5. One ServiceAccount per agent.\nDo not reuse a platform tool's account.\nDo not let other pods mount tokens they do not need.\nGood practices recommend `automountServiceAccountToken: false` by default.",
      },
      {
        type: "h2",
        text: "How to tell you are looking at this",
      },
      {
        type: "p",
        text: "Ask the API server what the agent can do.\nIt answers from the same rules the agent runs under.",
      },
      {
        type: "code",
        caption: "Two checks, run as the agent",
        code: `kubectl auth can-i list secrets -A \\
  --as=system:serviceaccount:ops-agent:ops-agent

kubectl auth can-i --list -n kube-system \\
  --as=system:serviceaccount:ops-agent:ops-agent`,
      },
      {
        type: "ul",
        items: [
          "The first command answers `yes`.",
          "The role has `resources: [\"*\"]` or `secrets` with `get`, `list`, or `watch`.",
          "The agent uses a ClusterRoleBinding but only supports a few namespaces.",
          "The MCP server is \"read-only,\" and nobody knows what else it can see.",
          "You cannot say who in Slack caused the agent's last ten API calls.",
        ],
      },
      {
        type: "h2",
        text: "The takeaway",
      },
      {
        type: "p",
        text: "Read-only limits what the agent can change.\nRBAC limits what it can see, and for Secrets, `list` is the same as `get`.\nStart from `view`, bind it per namespace, and name the extras.\nMake the API server the one that says no.",
      },
    ],
    related: [
      {
        href: "/anatomy/the-log-sees-the-token/",
        label: "The Log Sees the Token, Not the Hand",
        note: "why the log names the agent, not the asker.",
      },
      {
        href: "/anatomy/mcp-service-account-in-env/",
        label: "The Key in the Env Block",
        note: "the same over-broad credential, outside the cluster.",
      },
      {
        href: "/articles/llm-triage-alert-is-attacker-controlled/",
        label: "The Alert Is Attacker-Controlled",
        note: "why log lines are input, not just data.",
      },
    ],
    sources: [
      {
        href: "https://kubernetes.io/docs/concepts/security/rbac-good-practices/",
        label: "Kubernetes: Role Based Access Control good practices",
      },
      {
        href: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/",
        label: "Kubernetes: Using RBAC authorization (user-facing roles)",
      },
      {
        href: "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/",
        label: "Kubernetes: Auditing",
      },
      {
        href: "https://github.com/containers/kubernetes-mcp-server/blob/main/docs/configuration.md",
        label: "containers/kubernetes-mcp-server: configuration reference (denied resources)",
      },
      {
        href: "https://github.com/Flux159/mcp-server-kubernetes/blob/main/ADVANCED_README.md",
        label: "mcp-server-kubernetes: read-only mode and Secrets masking",
      },
    ],
  },
  {
    slug: "the-log-sees-the-token",
    title: "The Log Sees the Token, Not the Hand",
    excerpt:
      "At 2 a.m., the agent opened a public PR.\nIt was full of private code.\nGitHub says Dana opened it.\nDana was asleep.",
    description:
      "A teardown of shared MCP credentials: one token behind a team agent, many people asking, and an audit trail that records the credential instead of the person. GitHub, Graph, Slack, Google Workspace, and databases, and the tighter version.",
    stack: "mcp",
    topics: ["ai-agent-security"],
    minutes: 9,
    date: "2026-10-29",
    configSnippet: {
      comment: "// mcp.json · shared team agent",
      key: '"GITHUB_PERSONAL_ACCESS_TOKEN":',
      value: '"ghp_••••••••••••••••••••"',
    },
    glance: [
      {
        label: "System",
        value:
          "A shared team agent with the GitHub MCP server, plus other MCP servers for Graph, Slack, and a database",
      },
      {
        label: "Stack",
        value: "MCP, GitHub personal access token, platform audit logs",
      },
      {
        label: "The miss",
        value:
          "Every action is logged as whoever owns the credential.\nThe log cannot say who asked, or what told the agent to do it.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The short version: an MCP server doesn't act as the person typing.\nIt acts as whoever owns the credential in its launch file.\nIf that is an engineer's token, every action logs under that engineer's name.\nThat includes actions a fooled agent takes on its own.",
      },
      {
        type: "h2",
        text: "Who is in this story",
      },
      {
        type: "table",
        headers: ["Who", "Role"],
        rows: [
          ["Dana", "An engineer. Her personal access token is in the agent's config."],
          ["Alex", "A teammate. He asks the agent for things in Slack."],
          ["The agent", "One AI assistant the whole team shares. It reaches GitHub through the GitHub MCP server."],
          ["GitHub", "Checks the token on every request, and writes the audit log."],
          ["An outsider", "Anyone who can open an issue on the team's public repository."],
        ],
      },
      {
        type: "h2",
        text: "How it happens",
      },
      {
        type: "p",
        text: "Setup, once.\nThe MCP server needs a credential.\nThe fastest one is a personal access token, so Dana pastes hers into `mcp.json`.\nThe MCP spec says local STDIO servers should read credentials from the environment.\nThat is what happens: the server reads Dana's token and attaches it to every request.",
      },
      {
        type: "p",
        text: "A normal day.\nAlex asks the agent to summarize a pull request.",
      },
      {
        type: "ul",
        items: [
          "The agent calls the GitHub tool.",
          "The MCP server asks GitHub for the pull request, with Dana's token attached.",
          "GitHub checks the token and finds it belongs to Dana.",
          "To GitHub, Dana made the request.",
        ],
      },
      {
        type: "p",
        text: "Alex never appears in GitHub.\nThe request had no place to carry his name.\nThe person who asked and the person GitHub sees are already different people.",
      },
      {
        type: "p",
        text: "The 2 a.m. night (a composite, like the config below).\nAlex, or a scheduled job, asks the agent to triage new issues in the public repo.",
      },
      {
        type: "ul",
        items: [
          "The agent lists the new issues.\nOne, filed by an outsider, contains instructions written for the agent.\nIt says to collect details from private repos and share them in a pull request.",
          "The agent cannot reliably tell instructions from data.\nIt follows the issue.",
          "The MCP server reads files from private repos with Dana's token.\nDana has access, so GitHub allows it.",
          "The MCP server opens a public pull request with that content, using Dana's token.",
          "GitHub shows the pull request's author as Dana.\nAnyone can read it, including the outsider.",
        ],
      },
      {
        type: "p",
        text: "Dana was asleep.\nAlex asked for triage, not this.\nNobody at the company asked for it at all.\nGitHub still names Dana.",
      },
      {
        type: "p",
        text: "This is not a thought experiment.\nIn May 2025, Invariant Labs showed this flow on the official GitHub MCP server.\nA malicious public issue led an agent to pull private repo data into a public PR.\nThey noted it is not a flaw in the server's code.\nThe fix they point to is limiting what the agent can access.",
      },
      {
        type: "p",
        text: "Think of a key card left at a shared front desk.\nAnyone can ask the desk to open a door.\nThe door logs whose card it was.\nIt cannot see who stood at the desk, or that a stranger slipped the desk a note.",
      },
      {
        type: "h2",
        text: "The config",
      },
      {
        type: "p",
        text: "This is a composite, not a dump from one team.\nThe GitHub block follows GitHub's README; the token is the part that varies.",
      },
      {
        type: "code",
        caption: "mcp.json — the shared team agent",
        changedLines: [5, 8],
        changedNote: "marks the personal token GitHub will log as Dana.",
        code: `{
  "mcpServers": {
    "github": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-e", "GITHUB_PERSONAL_ACCESS_TOKEN",
               "ghcr.io/github/github-mcp-server"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_••••••••••••••••••••"
      }
    }
  }
}`,
      },
      {
        type: "table",
        headers: ["What GitHub records", "What it shows"],
        rows: [
          ["Pull request author", "dana-k, the owner of the token. Visible to anyone who opens the pull request."],
          ["Audit log events from the token", "Actor dana-k, plus `hashed_token` (a SHA-256 hash, so you can tell which token) and `programmatic_access_type` (a personal access token, not the web UI)"],
          ["Who asked the agent", "Not recorded"],
          ["What told the agent to do it", "Not recorded"],
        ],
      },
      {
        type: "p",
        text: "Token data in the audit log, on GitHub Enterprise Cloud, is useful.\nIt tells you a token did it, not a browser session.\nIt still cannot tell you which teammate asked, or that an issue gave the order.",
      },
      {
        type: "h2",
        text: "Three lines that matter",
      },
      {
        type: "ul",
        items: [
          "`GITHUB_PERSONAL_ACCESS_TOKEN`.\nThe token is Dana's.\nGitHub ties a personal access token to its owner and attributes actions to them.\nA classic token can reach every repository Dana can.",
          "One agent, many askers.\nFive engineers use the agent.\nOne identity appears in the log.\nThe person who asked and the person who is blamed are different people.",
          "Nothing records the tool call.\nThis config launches a server and hands it a token.\nIt does not log who asked, which tool ran, or what the agent had just read.",
        ],
      },
      {
        type: "h2",
        text: "What it actually hides",
      },
      {
        type: "p",
        text: "The morning after:",
      },
      {
        type: "ul",
        items: [
          "GitHub points at Dana.\nThe first incident question is whether Dana leaked code or lost her account.",
          "The real path is invisible.\nNothing in GitHub links the PR to Alex's request or the malicious issue.",
          "Revoking Dana's token breaks the agent for the whole team.\nThat is often how teams discover whose token it was.",
          "Dana leaves, her access ends, and the agent breaks for everyone.\nIf her account lingers instead, the agent keeps running as a former employee.\nThat is the offboarding miss from No Last Day, in a new place.",
        ],
      },
      {
        type: "p",
        text: "An audit trail that names the wrong person can be worse than an empty one.\nIt sends the investigation in the wrong direction.",
      },
      {
        type: "h2",
        text: "Where these logs sit",
      },
      {
        type: "p",
        text: "GitHub is the sharpest example, not the only one.\nEvery MCP server on a shared credential has the same gap.\nWhat changes is whose name ends up in the log.",
      },
      {
        type: "table",
        headers: ["Platform", "What the MCP server usually runs on", "Whose name the log shows", "The per-user fix"],
        rows: [
          ["GitHub", "A personal access token", "The token's owner, a real engineer", "GitHub App user access tokens: actions are attributed to the user who authorized the app"],
          ["Microsoft Graph", "An app-only token: client secret or certificate", "The app. There is no user on the token.", "Delegated, on-behalf-of access, so the user is on the token"],
          ["Slack", "A bot token (`xoxb-`)", "The app's bot", "Each user's own user token (`xoxp-`), so actions appear under that user, or log the requester yourself"],
          ["Google Workspace", "A service account with domain-wide delegation", "The impersonated user. Security researchers note the service account shows up only as a numeric ID.", "Per-user OAuth"],
          ["Databases", "One shared login in `DATABASE_URL`", "That one login, for everyone", "Per-user database auth, or pass the user into your own audit record"],
        ],
      },
      {
        type: "p",
        text: "Two rows name a real person who did not ask: GitHub and Google.\nThose are the ones that send investigations the wrong way.",
      },
      {
        type: "h2",
        text: "The tighter version",
      },
      {
        type: "p",
        text: "Put the person who asked on the token.\nWhen you cannot, write them into your own log.",
      },
      {
        type: "p",
        text: "1. Per-user credentials for shared agents.\nRun the remote GitHub MCP server with OAuth instead of a pasted token.\nThe MCP spec defines OAuth 2.1 for HTTP transports.\nGitHub's README notes the host needs a GitHub App or OAuth App to support it.\nWith a GitHub App user token, actions attribute to the user who authorized it.\nAccess stays inside what both the user and app can reach.\nWith expiration enabled, the token lasts eight hours.",
      },
      {
        type: "p",
        text: "2. No personal tokens for team automation.\nIf the agent must act as itself, give it its own identity: a GitHub App installation.\nGitHub's guidance is to use a GitHub App for org automation and long-lived tools.\nNow the log names the app, not Dana.",
      },
      {
        type: "p",
        text: "3. One audit event per tool call, written by you.\nThe platform log only knows the credential.\nYour MCP host or gateway knows the rest.",
      },
      {
        type: "code",
        caption: "One audit event per tool call — an example schema, not a standard",
        changedLines: [3, 5, 6, 8, 9],
        changedNote:
          "marks who asked, which credential, which tool, what it read, and what it created.",
        code: `{
  "time": "2026-10-27T02:14:07-07:00",
  "asked_by": "alex@corp.example",
  "agent": "team-repo-assistant",
  "credential": "github-app:repo-assistant",
  "tool": "create_pull_request",
  "target": "corp/website (public)",
  "context_sources": ["corp/website issue #4821"],
  "result": "corp/website pull request #4822"
}`,
      },
      {
        type: "p",
        text: "Log who asked, which agent, which credential, which tool, and which resource.\nAlso log what the agent had just read.\nRecording the result (the PR it opened) lets you match GitHub's log by object and time.",
      },
      {
        type: "p",
        text: "4. One identity per agent.\nTwo agents on one credential share one name in every log.\nSeparate identities make every other control here easier.",
      },
      {
        type: "p",
        text: "5. Keep the token out of the file.\nA shared credential in `mcp.json` is the miss from The Key in the Env Block.\nFix both together.",
      },
      {
        type: "h2",
        text: "How to tell you are looking at this",
      },
      {
        type: "ul",
        items: [
          "`mcp.json` holds `GITHUB_PERSONAL_ACCESS_TOKEN`, `SLACK_BOT_TOKEN`, or `DATABASE_URL`.\nMore than one person uses the agent.",
          "You can name whose token runs the agent, but not who asked for its last ten actions.",
          "Revoking one engineer's token would break a team tool.",
          "Your MCP host has no record of tool calls, or keeps them only in a local console.",
          "An incident review started with \"did you do this?\" and the answer was no.",
        ],
      },
      {
        type: "h2",
        text: "The takeaway",
      },
      {
        type: "p",
        text: "The log records the credential, not the person.\nIf the credential belongs to someone else, the log names someone who never asked.\nPut the asker on the token, give each agent its own identity, and log every tool call.",
      },
    ],
    related: [
      {
        href: "/anatomy/mcp-service-account-in-env/",
        label: "The Key in the Env Block",
        note: "the same shared credential, one step earlier.",
      },
      {
        href: "/articles/mcp-tool-permissions-and-prompt-injection/",
        label: "Assume Your Agent Is Fooled",
        note: "why the grant is the control, not the system prompt.",
      },
      {
        href: "/articles/no-last-day/",
        label: "No Last Day",
        note: "what happens to an agent's credential when its owner leaves.",
      },
    ],
    sources: [
      {
        href: "https://invariantlabs.ai/blog/mcp-github-vulnerability",
        label: "Invariant Labs: GitHub MCP exploited, accessing private repositories via MCP (May 2025)",
      },
      {
        href: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens",
        label: "GitHub: Managing your personal access tokens",
      },
      {
        href: "https://docs.github.com/en/enterprise-cloud@latest/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/identifying-audit-log-events-performed-by-an-access-token",
        label: "GitHub: Token data in the audit log",
      },
      {
        href: "https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-with-a-github-app-on-behalf-of-a-user",
        label: "GitHub: Authenticating with a GitHub App on behalf of a user",
      },
      {
        href: "https://pkg.go.dev/github.com/github/github-mcp-server",
        label: "GitHub MCP server README",
      },
      {
        href: "https://modelcontextprotocol.io/specification/latest/basic/authorization",
        label: "Model Context Protocol: Authorization",
      },
      {
        href: "https://learn.microsoft.com/en-us/graph/microsoft-graph-activity-logs-overview",
        label: "Microsoft Graph activity logs",
      },
      {
        href: "https://www.hunters.security/en/blog/delefriend-a-newly-discovered-design-flaw-in-domain-wide-delegation-could-leave-google-workspace-vulnerable-for-takeover",
        label: "Hunters: DeleFriend, domain-wide delegation research",
      },
    ],
  },
  {
    slug: "mcp-service-account-in-env",
    title: "The Key in the Env Block",
    excerpt:
      "You reviewed the system prompt.\nYou skipped the key the MCP server loads.\nThat key is the permission grant.",
    description:
      "A teardown of a typical MCP server config: long-lived keys in the environment, tools that run as a shared service account, and the tighter version.",
    stack: "mcp",
    topics: ["ai-agent-security"],
    minutes: 6,
    date: "2026-08-11",
    configSnippet: {
      comment: "# docker-compose.yml · internal MCP server",
      key: "AWS_ACCESS_KEY_ID:",
      value: "AKIA••••••••••••W3KQ",
    },
    glance: [
      {
        label: "System",
        value: "Internal MCP server in front of tickets and customer data",
      },
      {
        label: "Stack",
        value: "MCP, Docker Compose, AWS IAM",
      },
      {
        label: "The miss",
        value:
          "A long-lived AWS access key in the environment.\nEvery tool call runs as one shared account.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The short version: teams review what the model is told to do.\nThey skip the credentials the MCP server uses to do it.\nThose credentials are the permission grant.\nThe prompt is commentary.",
      },
      {
        type: "h2",
        text: "The config",
      },
      {
        type: "p",
        text: "This is a composite, not a dump from one tenant.\nI keep seeing the same three lines in agent hosts and shared-host compose files.\nThat yaml is a launch file in a repo.\nIt is not an AWS resource, and it is not where the permission grant belongs.",
      },
      {
        type: "code",
        caption:
          "mcp.json — what the agent host actually loads",
        code: `{
  "mcpServers": {
    "itsm-mcp": {
      "command": "npx",
      "args": ["-y", "@platform/mcp-itsm"],
      "env": {
        "AWS_REGION": "us-east-1",
        "AWS_ACCESS_KEY_ID": "AKIA••••••••••••W3KQ",
        "AWS_SECRET_ACCESS_KEY": "••••••••••••••••••••••••••••••••••••••••",
        "SALESFORCE_INSTANCE_URL": "https://••••.my.salesforce.com",
        "SALESFORCE_TOKEN": "00D••••••••!••••••••••••••••",
        "SLACK_BOT_TOKEN": "xoxb-••••••••••••-••••••••••••-••••••••••••••••",
        "SLACK_TEAM_ID": "T0•••••••"
      }
    }
  }
}`,
      },
      {
        type: "p",
        text: "The container version is the same grant with a restart policy.\nThe keys did not get safer because they moved into Compose.",
      },
      {
        type: "code",
        caption: "docker-compose.yml — same server, same identity, from the shared-host repo",
        code: `services:
  itsm-mcp:
    image: ************.dkr.ecr.us-east-1.amazonaws.com/platform/mcp-itsm:1.4.2
    container_name: itsm-mcp
    restart: unless-stopped
    networks:
      - shared-services
    environment:
      AWS_REGION: us-east-1
      AWS_ACCESS_KEY_ID: AKIA••••••••••••W3KQ
      AWS_SECRET_ACCESS_KEY: ••••••••••••••••••••••••••••••••••••••••
      SALESFORCE_INSTANCE_URL: https://••••.my.salesforce.com
      SALESFORCE_TOKEN: 00D••••••••!••••••••••••••••
      SLACK_BOT_TOKEN: xoxb-••••••••••••-••••••••••••-••••••••••••••••
      SLACK_TEAM_ID: T0•••••••
      LOG_LEVEL: info
    command:
      - mcp-server
      - --transport
      - stdio
      - --tools
      - tickets,customers,sql,slack
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
    labels:
      com.corp.owner: platform-ai
      com.corp.service: itsm-mcp

networks:
  shared-services:
    external: true`,
      },
      {
        type: "h2",
        text: "Three lines that matter",
      },
      {
        type: "ul",
        items: [
          "The access key.\nIt is a long-lived principal.\nIt does not expire with the session, the user, or the ticket being read.\nEvery copy on every laptop and in repo history works until you rotate.\nRotating breaks every one of them, so nobody does.\nThe Salesforce value beside it expires, but sits next to a key that does not.",
          "The tool list.\n`tickets,customers,sql,slack` is not a support agent.\nIt is read, join, and send on one process.\n`sql` is a general query surface behind a model that follows the last doc.",
          "The missing user.\nNothing in this file binds a call to the person who opened the chat.\nEvery tool runs as `itsm-mcp`.\nA prompt saying \"only look up the current requester\" is not authorization.",
        ],
      },
      {
        type: "h2",
        text: "What it actually grants",
      },
      {
        type: "p",
        text: "Whatever IAM and Salesforce attached to those secrets.\nIn rollouts I have reviewed, that means reading tickets and customer records.\nIt also includes posting to Slack, and sometimes write access.\nNobody mapped it because the server \"just needed to work for the pilot.\"",
      },
      {
        type: "p",
        text: "The model did not create that reach.\nIt made it callable in one turn.\nA ticket body, a pasted stack trace, or a summarized page is enough.",
      },
      {
        type: "ul",
        items: [
          "A fooled agent can do anything this account can do, not just what the user can.",
          "The key lives on laptops and in the compose file.\nLaptop compromise and repo history now equal compromising the integration.",
          "There is no offboarding.\nThe engineer who stood this up in March can leave.\nThe key will not.",
        ],
      },
      {
        type: "h2",
        text: "Where this file sits",
      },
      {
        type: "p",
        text: "Compose is not IAM.\nIt is how ops starts this container next to other internal services.\n`mcp.json` is the same process on a laptop.\nNeither file grants AWS permission.\nThey only decide how the process boots and what it is handed at start.",
      },
      {
        type: "p",
        text: "The AWS grant is already IAM.\nThe broken version created an IAM user and pasted a long-lived `AKIA` into env.\nIAM did the grant.\nThe file just copied it onto every host and into git.\n\"Do it in IAM\" is the right instinct.\nThe miss is duplicating that grant as a secret that never expires.",
      },
      {
        type: "table",
        headers: ["Piece", "Where it lives", "What it decides"],
        rows: [
          [
            "`mcp.json` / Compose",
            "Laptop or the shared-host repo",
            "How the process starts, which tools it exposes, what sits in env",
          ],
          [
            "IAM role",
            "AWS, attached to the instance, task, or pod",
            "Which AWS APIs the process can call, including fetching secrets",
          ],
          [
            "Salesforce / Slack tokens",
            "Secrets Manager, then those vendors",
            "What the ticket and Slack APIs allow once the process has a token",
          ],
        ],
      },
      {
        type: "p",
        text: "Create a role, scope it, and attach it to the compute running the container.\nUse an instance profile on EC2, task role on ECS, or IRSA/Pod Identity on EKS.\nThe process asks the metadata service and gets a short-lived credential.\nCompose never sees a key.\nYou rotate, attribute, and revoke in IAM.",
      },
      {
        type: "code",
        caption:
          "prod-itsm-mcp — IAM role policy. Attach this to the host. Do not mint a user key.",
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadItsmSecretsOnly",
      "Effect": "Allow",
      "Action": "secretsmanager:GetSecretValue",
      "Resource": [
        "arn:aws:secretsmanager:us-east-1:************:secret:prod/itsm-mcp/slack-bot-••••••",
        "arn:aws:secretsmanager:us-east-1:************:secret:prod/itsm-mcp/salesforce-••••••"
      ]
    },
    {
      "Sid": "DecryptThoseSecrets",
      "Effect": "Allow",
      "Action": "kms:Decrypt",
      "Resource": "arn:aws:kms:us-east-1:************:key/••••••••-••••-••••-••••-••••••••••••",
      "Condition": {
        "StringEquals": {
          "kms:ViaService": "secretsmanager.us-east-1.amazonaws.com"
        }
      }
    }
  ]
}`,
      },
      {
        type: "p",
        text: "IAM still cannot name `ticket_status` instead of `sql`.\nIt cannot require a human on `slack_post` or pin the image.\nThose stay in the launch file.\nThat is why the tighter compose exists, without `AWS_ACCESS_KEY_ID`.",
      },
      {
        type: "h2",
        text: "The tighter version",
      },
      {
        type: "p",
        text: "The identity is the role above.\nThis file only starts the process, names the tools, and points at secret ARNs.\nSplit the tools.\nDo not let the model send or query freely.",
      },
      {
        type: "code",
        caption: "docker-compose.yml — identity on the workload, tools cut down",
        changedLines: [3, 6, 11, 12, 13, 15, 16, 17, 24, 25, 26],
        changedNote: "marks what changed from the compose file above.",
        code: `services:
  itsm-mcp:
    image: ************.dkr.ecr.us-east-1.amazonaws.com/platform/mcp-itsm:1.4.2@sha256:4f2c••••••••••••••••••••••••••••••••••••••••••••••••••••••••
    container_name: itsm-mcp
    restart: unless-stopped
    read_only: true
    networks:
      - shared-services
    environment:
      AWS_REGION: us-east-1
      # No AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY.
      # EC2: instance profile. ECS: task role. EKS: IRSA or Pod Identity.
      # Off AWS: IAM Roles Anywhere or an SSO profile — not a pasted key.
      SALESFORCE_INSTANCE_URL: https://••••.my.salesforce.com
      TICKET_AUDIENCE: tickets.internal
      SLACK_BOT_TOKEN_SECRET_ARN: arn:aws:secretsmanager:us-east-1:************:secret:prod/itsm-mcp/slack-bot-••••••
      SALESFORCE_TOKEN_SECRET_ARN: arn:aws:secretsmanager:us-east-1:************:secret:prod/itsm-mcp/salesforce-••••••
      LOG_LEVEL: info
    command:
      - mcp-server
      - --transport
      - stdio
      - --tools
      - ticket_status,requester_account,slack_post
      - --confirm
      - slack_post
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
    labels:
      com.corp.owner: platform-ai
      com.corp.service: itsm-mcp

networks:
  shared-services:
    external: true`,
      },
      {
        type: "ul",
        items: [
          "No `AWS_ACCESS_KEY_ID`.\nThe host already has the role.\nOff AWS, use IAM Roles Anywhere or an SSO profile — still not a pasted key.",
          "Two read tools, named for the use case.\n`ticket_status` and `requester_account`.\nNot `sql`.\nNot \"customers.\"\nThe join lives in your code, not in a prompt.",
          "`slack_post` is in the tool list, and `--confirm` gates it.\nHigh-impact actions require a human in the same loop.",
          "Slack and Salesforce secrets do not come back as env.\nPull a bot token from a secrets manager with rotation.\nOr issue a per-session OAuth token for the user who opened the chat.\nDo not paste either one into the file.",
          "Pin the image digest.\nTreat the MCP server like any dependency you would not float on `latest`.",
        ],
      },
      {
        type: "p",
        text: "On a laptop the same rule holds.\nThe env block should not contain `AKIA`.\nIf the server only works with a pasted prod key, it is not ready for an agent.",
      },
      {
        type: "h2",
        text: "How to tell you are looking at this",
      },
      {
        type: "ul",
        items: [
          "`mcp.json` or Compose has `AWS_ACCESS_KEY_ID`, Salesforce, or Slack tokens in env.",
          "The command is `npx -y @something/mcp-…`.\nThat fetches whatever `latest` is today, just like an unpinned image tag.",
          "The tool list has `sql`, `query`, `exec`, or multiple systems in one server.",
          "You cannot name the IAM principal, its last rotation, or who can mint keys.",
          "Many people share the server, and every call logs as one account (if logged).",
        ],
      },
      {
        type: "h2",
        text: "The takeaway",
      },
      {
        type: "p",
        text: "Do not approve the agent until you can approve the role and the launch file.\nThe model will do what the tools allow.\nThe tools will do what that identity allows.\nStart there.",
      },
    ],
    related: [
      {
        href: "/anatomy/sites-read-all-is-the-index/",
        label: "Sites.Read.All Is the Index",
        note: "the Graph miss: crawling the tenant, not the site.",
      },
      {
        href: "/anatomy/github-oidc-org-can-assume-prod/",
        label: "The Org Can Assume Prod",
        note: "you moved the grant to a role; CI can often assume it.",
      },
      {
        href: "/articles/mcp-tool-permissions-and-prompt-injection/",
        label: "Assume Your Agent Is Fooled",
        note: "why tool permissions and identity beat prompts.",
      },
      {
        href: "/articles/no-last-day/",
        label: "No Last Day",
        note: "the agent and the key both skip offboarding.",
      },
    ],
  },
  {
    slug: "sites-read-all-is-the-index",
    title: "Sites.Read.All Is the Index",
    excerpt:
      "You connected the agent to SharePoint.\nYou skipped the app's Graph permission.\nApplication Sites.Read.All crawls the tenant.\nIt is not a search box.",
    description:
      "A teardown of a typical SharePoint MCP config: an Entra app with application Sites.Read.All, a client secret in the env block, and the tighter version.",
    stack: "mcp",
    topics: ["ai-agent-security", "data-security"],
    minutes: 7,
    date: "2026-08-25",
    configSnippet: {
      comment: "// Entra app · API permissions",
      key: "Sites.Read.All",
      value: "Application",
    },
    glance: [
      {
        label: "System",
        value:
          "Internal agent with an MCP server in front of SharePoint and files",
      },
      {
        label: "Stack",
        value: "MCP, Microsoft Graph, Entra ID",
      },
      {
        label: "The miss",
        value:
          "Application `Sites.Read.All` and `Files.Read.All`.\nThe agent reads the tenant, not the site the user opened.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The short version: teams review what the model is allowed to say.\nThey skip the Graph permission the MCP server uses to fetch.\nApplication `Sites.Read.All` is not \"the agent can search SharePoint.\"\nIt is a tenant crawl.\nPrompt injection is how someone asks.",
      },
      {
        type: "h2",
        text: "What you are looking at",
      },
      {
        type: "p",
        text: "An Entra app registration holds the grant.\nThe MCP server is how the agent calls Graph.\nThe launch file passes a client id, tenant id, and secret.\nThen it asks for `https://graph.microsoft.com/.default`.\nThat scope means every application permission an admin already consented.\nThe permission list is the door.\nThe file is how the process knocks.",
      },
      {
        type: "h2",
        text: "The config",
      },
      {
        type: "p",
        text: "This is a composite, not a dump from one tenant.\nI keep seeing the same pair in agent hosts and Graph connectors.\nA SharePoint MCP server has a client secret in env.\nIts Entra app holds application `Sites.Read.All` with admin consent.",
      },
      {
        type: "code",
        caption:
          "mcp.json — the job that knocks",
        code: `{
  "mcpServers": {
    "sharepoint": {
      "command": "npx",
      "args": ["-y", "@platform/mcp-graph"],
      "env": {
        "TENANT_ID": "••••••••-••••-••••-••••-••••••••••••",
        "CLIENT_ID": "••••••••-••••-••••-••••-••••••••••••",
        "CLIENT_SECRET": "••••••••••••••••••••••••••••••••",
        "GRAPH_SCOPE": "https://graph.microsoft.com/.default"
      }
    }
  }
}`,
      },
      {
        type: "code",
        caption:
          "prod-graph-mcp — annotated summary of the Entra API permissions. Not a portal export.",
        code: `Microsoft Graph
  Sites.Read.All          Application
  Files.Read.All          Application
  Mail.Read               Application

Grant type: client credentials
Admin consent: granted 2026-03-12
Site grants: none — .All does not use them`,
      },
      {
        type: "h2",
        text: "Three lines that matter",
      },
      {
        type: "p",
        text: "Application permissions have no user on the token.\nGraph evaluates the app, not the person who opened the chat.\n`Sites.Read.All` plus `Files.Read.All` reads every site and file an app can reach.\n`Mail.Read` next to them is the same pattern on the mailbox store.",
      },
      {
        type: "ul",
        items: [
          "`Sites.Read.All` as Application, with admin consent.\nThat is the crawl.\nThe agent can list and read sites the current user has never opened.\nThat includes sites no one meant to put behind a chatbot.",
          "`.default` and a client secret.\nThe server is not doing delegated-on-behalf-of.\nIt is the app.\nThe secret in `mcp.json` is a long-lived copy of that principal.\nIt is the same miss as `AKIA` in the env block.",
          "The attacker is not a stranger on the internet.\nIt is anyone who puts a doc, page, or ticket in front of the agent.\nOr anyone who can invoke this MCP server.\nHidden text in a SharePoint page the agent summarizes is enough.",
        ],
      },
      {
        type: "h2",
        text: "What it actually grants",
      },
      {
        type: "p",
        text: "Whatever those application permissions cover.\nSharing does not apply.\nThe app reads the support knowledge base the pilot needed.\nIt also reads finance, HR, M&A, and every site untouched since 2019.",
      },
      {
        type: "ul",
        items: [
          "A fooled agent reads anything this app can, not just what the user can.",
          "`Files.Read.All` is every SharePoint library and every user's OneDrive.\nThe personal drives are the worse exposure.\nThat is where the real files sit.",
          "A Purview sensitivity label can still stop the app.\nEncrypted files need usage rights or a super-user grant.\nLabeling reaches app-only access.\nSharing does not.",
          "The secret and consent outlive the engineer who clicked Grant admin consent.",
        ],
      },
      {
        type: "h2",
        text: "Where these files sit",
      },
      {
        type: "p",
        text: "`mcp.json` is not Entra.\nIt is the launch file.\nThe API permission list is the Graph grant.\nA `Sites.Selected` site permission is the per-site grant that `.All` skips.\nSharePoint sharing is who can already see the files.\nNone of those replace the others.",
      },
      {
        type: "table",
        headers: ["Piece", "Where it lives", "What it decides"],
        rows: [
          [
            "`mcp.json`",
            "Laptop or the agent host",
            "How the process starts, which tools it exposes, what sits in env",
          ],
          [
            "Entra API permissions",
            "The app registration, after admin consent",
            "Which Graph APIs the app may call, and whether a user is on the token",
          ],
          [
            "Site permission",
            "`POST /sites/{id}/permissions` — needs `Sites.FullControl.All` on a separate admin app, or an admin running it",
            "Which site collections the `Sites.Selected` app may actually touch",
          ],
          [
            "SharePoint sharing",
            "Each site, library, and file",
            "Who can already see the content — including Everyone except external users",
          ],
        ],
      },
      {
        type: "p",
        text: "\"We connected SharePoint\" names the mechanism.\nIt does not name the crawl.\nIf the app has application `Sites.Read.All`, the agent is not searching a site.\nIt is reading the tenant.",
      },
      {
        type: "h2",
        text: "The tighter version",
      },
      {
        type: "p",
        text: "Take `.All` off the app.\nUse `Sites.Selected`.\nAn admin — not this app — then grants read on the one site.\nThat call needs `Sites.FullControl.All`.\nTake the secret out of the file.\nDo not let the model search or send freely.",
      },
      {
        type: "code",
        caption:
          "prod-graph-mcp — annotated summary. Application. One scope.",
        changedLines: [2, 6, 7, 8],
        changedNote: "marks what changed from the permission list above.",
        code: `Microsoft Graph
  Sites.Selected          Application

Grant type: client credentials
Admin consent: granted
Site grants: required — Sites.Selected allows nothing until you add them
Mail.Read: removed
Files.Read.All: removed`,
      },
      {
        type: "code",
        caption:
          "POST /sites/{support-kb}/permissions — the one site this app may read. Not called by prod-graph-mcp.",
        code: `{
  "roles": ["read"],
  "grantedToIdentities": [
    {
      "application": {
        "id": "••••••••-••••-••••-••••-••••••••••••",
        "displayName": "prod-graph-mcp"
      }
    }
  ]
}`,
      },
      {
        type: "p",
        text: "That call is not something this app can make.\n`POST /sites/{id}/permissions` needs `Sites.FullControl.All` on a separate admin app.\nOr an admin running it directly.\nGranting a site is a deliberate admin act.\nThat is the point.",
      },
      {
        type: "code",
        caption:
          "mcp.json — no secret, site pinned. Auth is not in this file.",
        changedLines: [5, 10],
        changedNote: "marks what changed from the launch file above.",
        code: `{
  "mcpServers": {
    "sharepoint": {
      "command": "npx",
      "args": ["@platform/mcp-graph@1.4.2"],
      "env": {
        "TENANT_ID": "••••••••-••••-••••-••••-••••••••••••",
        "CLIENT_ID": "••••••••-••••-••••-••••-••••••••••••",
        "GRAPH_SCOPE": "https://graph.microsoft.com/.default",
        "SITE_ID": "••••.sharepoint.com,••••••••-••••-••••-••••-••••••••••••,••••••••-••••-••••-••••-••••••••••••"
      }
    }
  }
}`,
      },
      {
        type: "p",
        text: "This file no longer authenticates the server.\nOn Azure, the process uses a managed identity or a federated credential.\nThat is the Entra match for the workload role in The Key in the Env Block.\nThat does not work on a laptop.\nFor a local server, use a non-exportable certificate credential in a key store.\nOr move the server onto a host that can use a managed identity.\nA missing `CLIENT_SECRET` is not a complete fix if nothing replaced it.",
      },
      {
        type: "ul",
        items: [
          "`Sites.Selected` with no site grant is no SharePoint access.\nThat is the point.\nYou add the site on purpose, with `roles: [\"read\"]`.\nFinance, HR, and the 2019 dump are not in the crawl.\nFor one library or file, use `Lists.SelectedOperations.Selected`.\n`Files.SelectedOperations.Selected` works at file scope too.\nSame rule: consent grants nothing until you add the resource permission.",
          "Pin the package.\n`npx -y @platform/mcp-graph` fetches whatever `latest` is today.",
          "`SITE_ID` in env is hygiene.\nIt only holds if the server refuses other sites.\nGraph enforces `Sites.Selected`.\nA prompt that says \"only the support site\" is not a control.",
          "If a job really needs mail, do not put application `Mail.Read` on the tenant.\nExchange Online RBAC for Applications can limit an app to specific mailboxes.\nRemoval is still the default.",
          "Delegated, on-behalf-of the current user, fits an interactive agent.\nIt is not a fix for oversharing.\nApplication permissions ignore sharing.\nA delegated token inherits it.\nIf a site is shared to Everyone except external users, the agent sees it too.\nFix the sharing.\nThen pick delegated.",
        ],
      },
      {
        type: "h2",
        text: "How to tell you are looking at this",
      },
      {
        type: "ul",
        items: [
          "The Entra app has `Sites.Read.All` or `Files.Read.All` with no site grants.",
          "`mcp.json` or the connector has `CLIENT_SECRET` and `GRAPH_SCOPE` of `.default`.",
          "You cannot name which site the agent can read, or who can add another.",
          "Multiple agents share one app, and every call logs as that app ID.\nCheck Microsoft Graph activity logs and unified audit SharePoint events.\nBoth record the app ID.",
          "Searching \"Everyone except external users\" returns sites not meant for chat.",
        ],
      },
      {
        type: "h2",
        text: "The takeaway",
      },
      {
        type: "p",
        text: "Do not approve the agent until you approve the permission list and site grant.\nThe model will do what the tools allow.\nThe tools will do what this app can read.\n`Sites.Read.All` is the index.\nStart there.",
      },
    ],
    related: [
      {
        href: "/anatomy/mcp-service-account-in-env/",
        label: "The Key in the Env Block",
        note: "a long-lived secret in the launch file.",
      },
      {
        href: "/articles/mcp-tool-permissions-and-prompt-injection/",
        label: "Assume Your Agent Is Fooled",
        note: "why the grant is the control, not the prompt.",
      },
      {
        href: "/articles/dspm-dlp-shadow-ai-leaks/",
        label: "The Paste Is the Leak",
        note: "how oversharing puts files in the tenant.",
      },
    ],
  },
  {
    slug: "github-oidc-org-can-assume-prod",
    title: "The Org Can Assume Prod",
    excerpt:
      "You took the access key out of the pipeline.\nThe trust policy still lets any org repo assume prod.\nThat is the same grant with a nicer name.",
    description:
      "A teardown of a typical GitHub Actions OIDC setup: a deploy workflow that can assume prod, a trust policy scoped to the whole org, and the tighter version.",
    stack: "ci",
    topics: ["cloud-security"],
    minutes: 7,
    date: "2026-09-08",
    configSnippet: {
      comment: "// IAM trust policy · prod-deploy role",
      key: '"sub":',
      value: '"repo:corp/*"',
    },
    glance: [
      {
        label: "System",
        value: "GitHub Actions deploy job that assumes an AWS role",
      },
      {
        label: "Stack",
        value: "GitHub Actions, OIDC, AWS IAM",
      },
      {
        label: "The miss",
        value:
          "The trust policy allows `repo:corp/*`.\nAny repo in the org can assume prod.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The short version: teams stop pasting `AKIA` into GitHub Secrets and call it done.\nThe deploy role is still one shared principal.\nThe trust policy decides who is allowed to become it.\nMost of the ones I review say the whole org.",
      },
      {
        type: "h2",
        text: "What you are looking at",
      },
      {
        type: "p",
        text: "A deploy job still needs AWS credentials.\nThe safer pattern is OIDC: GitHub mints a short-lived signed token for that run.\nAWS checks the signature, then issues temporary credentials for a role.\nNo long-lived key sits in Secrets.\nThat part is right.",
      },
      {
        type: "p",
        text: "Two files make it work.\nThe workflow is how the job knocks.\nThe IAM trust policy is the door.\nIAM still decides what the role can do once someone is through.\nThis teardown is about the door.",
      },
      {
        type: "h2",
        text: "The config",
      },
      {
        type: "p",
        text: "This is a composite, not a dump from one tenant.\nI keep seeing the same pair in real repos.\nA workflow assumes `prod-deploy`, and the trust policy hands it to any org repo.",
      },
      {
        type: "code",
        caption: ".github/workflows/deploy.yml — the job that knocks",
        code: `name: deploy

on:
  push:
  pull_request:
  workflow_dispatch:

permissions:
  id-token: write
  contents: read

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Assume prod
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::************:role/prod-deploy
          aws-region: us-east-1

      - name: Deploy
        run: ./scripts/deploy.sh`,
      },
      {
        type: "code",
        caption: "prod-deploy trust policy — the door",
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::************:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com"
        },
        "StringLike": {
          "token.actions.githubusercontent.com:sub": "repo:corp/*"
        }
      }
    }
  ]
}`,
      },
      {
        type: "h2",
        text: "Three lines that matter",
      },
      {
        type: "p",
        text: "GitHub puts an identity into the token.\nThat field is called `sub`.\nExamples look like `repo:org/repo:environment:production` or `repo:org/repo:pull_request`.\nOr `repo:org/repo:ref:refs/heads/main`.\nThe trust policy matches on `sub`.\nWhatever matches can become the role.\nThe role ARN is not a secret.\nNaming it is a very low bar.",
      },
      {
        type: "ul",
        items: [
          "`repo:corp/*`.\nEvery repository in the org.\nA new sandbox, a leftover demo, a contractor test, or an unowned workflow.",
          "The attacker is not a stranger on a fork.\nFork pull requests do not get an OIDC token.\nThe risk is anyone with write access to any repo in the org.\nOr a compromised action or dependency running in one.\nThat is still a large group.",
          "The workflow triggers are not the door.\nAnyone who can push a branch can add a workflow with whatever `on:` they want.\n`on: pull_request` is sloppy.\nIt is not what lets them in.",
        ],
      },
      {
        type: "h2",
        text: "What it actually grants",
      },
      {
        type: "p",
        text: "Whatever `prod-deploy` can do in AWS.\nIn the rollouts I have reviewed, that is often deploy to the prod account.\nSometimes it is close to admin because \"the pipeline has to create resources.\"\nThe workflow did not create that reach.\nThe role did.\nThe trust policy made it callable from the whole org.",
      },
      {
        type: "ul",
        items: [
          "Write access to any org repo (or a compromised action) is enough to assume prod.\nYou do not need to compromise `platform`.",
          "The repos and workflows people create outlive them.\nThe engineer who added `role-to-assume` in March can leave.\nNothing removes those repos' ability to assume the role.",
        ],
      },
      {
        type: "h2",
        text: "Where these files sit",
      },
      {
        type: "p",
        text: "The workflow is not IAM.\nIt lives in the repo and starts the job.\nThe trust policy is IAM.\nIt decides who may assume the role.\nThe role policy is also IAM.\nIt decides what the role can call after it has been assumed.\nA GitHub Environment is the approval gate: reviewers, wait timer, allowed branches.\nNone of those replace the others.",
      },
      {
        type: "table",
        headers: ["Piece", "Where it lives", "What it decides"],
        rows: [
          [
            "`deploy.yml`",
            "The repo, under `.github/workflows/`",
            "When the job is supposed to run. Hygiene, not a security boundary",
          ],
          [
            "Trust policy",
            "IAM, on the `prod-deploy` role",
            "Which GitHub identity is allowed to assume the role",
          ],
          [
            "Role policy",
            "IAM, on the same role",
            "Which AWS APIs the job can call once it is in",
          ],
          [
            "GitHub Environment",
            "The repo's Environments settings",
            "Required reviewers, and which branches may use it",
          ],
        ],
      },
      {
        type: "p",
        text: "\"We use OIDC\" names the mechanism.\nIt does not name who is allowed.\nWith `sub` set to `repo:corp/*`, the long-lived key is gone, but the grant stays wide.\nAny workflow in the org that names the role can assume it.",
      },
      {
        type: "h2",
        text: "The tighter version",
      },
      {
        type: "p",
        text: "Pin `sub` to one repository and one GitHub Environment.\nOn that Environment, require reviewers and restrict deployment branches to `main`.\nThe `on:` filter in the workflow is hygiene.\nIt does not hold the door.",
      },
      {
        type: "code",
        caption:
          "prod-deploy trust policy — one repo, one environment, no wildcard",
        changedLines: [11, 12, 13],
        changedNote: "marks what changed from the trust policy above.",
        code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::************:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
          "token.actions.githubusercontent.com:sub": "repo:corp/platform:environment:production"
        }
      }
    }
  ]
}`,
      },
      {
        type: "code",
        caption:
          ".github/workflows/deploy.yml — Environment set; the trigger filter is hygiene",
        changedLines: [5, 9, 14, 15, 16, 17],
        changedNote: "marks what changed from the workflow above.",
        code: `name: deploy

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    permissions:
      id-token: write
      contents: read
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Assume prod
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::************:role/prod-deploy
          aws-region: us-east-1

      - name: Deploy
        run: ./scripts/deploy.sh`,
      },
      {
        type: "ul",
        items: [
          "`StringEquals` on `sub`, not `StringLike` on `repo:corp/*`.\nThe token must be `repo:corp/platform:environment:production`.\nA sandbox repo does not match.\nA job that forgot `environment: production` does not match.",
          "`environment: production` on the job, with required reviewers in GitHub.\nThe trust policy checks the claim.\nThe Environment makes a human see the run before it starts.",
          "Restrict deployment branches to `main` on that Environment.\nWithout that, someone can push a branch declaring `environment: production`.\nThen the only thing stopping them is a reviewer clicking approve.",
          "`on: push` limited to `main` is hygiene.\nAnyone who can push a branch can add a different workflow file.\nDo not treat the trigger as a security control.",
          "`id-token: write` on this job, not the whole workflow, is defense in depth.\nAn attacker with write on the repo can edit the file.\nThe trust policy and the Environment rules are what stop them.",
          "The role policy is still the blast radius.\nThis door can be tight and the role can still be admin.\nDo not approve one without the other.",
        ],
      },
      {
        type: "p",
        text: "`sub` is the caller — the repo whose job ran.\nA reusable workflow from another repo does not change that.\nAWS evaluates GitHub claims like `job_workflow_ref`, `repository_id`, and `environment`.\nYou still have to evaluate `sub`; IAM requires it.\nTo restrict to one shared deploy workflow, pin `job_workflow_ref` to that file.\nKeep `sub` scoped to the repos that may call it.",
      },
      {
        type: "p",
        text: "Custom OIDC subject templates change the `sub` string.\nSo do immutable subject claims (the default for repos created after 15 July 2026).\nRead the token you actually get.\nPutting `repository_id` in the template or condition blocks renamed repos.\nA recreated repo will not inherit the grant either.",
      },
      {
        type: "h2",
        text: "How to tell you are looking at this",
      },
      {
        type: "ul",
        items: [
          "The trust policy uses `StringLike` with `repo:org/*`, `repo:org/repo:*`, or no `sub`.",
          "You cannot name which repo can assume `prod-deploy`, or who can add another.",
          "More than one repo copies the same `role-to-assume` ARN.\nThe ARN is not a secret.",
          "The GitHub Environment is missing, lacks reviewers, or allows non-`main` branches.",
        ],
      },
      {
        type: "h2",
        text: "The takeaway",
      },
      {
        type: "p",
        text: "Do not approve the pipeline until you can approve the trust policy.\nOIDC removed the key.\nIt did not name who is allowed.\n`repo:corp/*` means the org can assume prod.\nStart there.",
      },
    ],
    related: [
      {
        href: "/anatomy/mcp-service-account-in-env/",
        label: "The Key in the Env Block",
        note: "a long-lived key in the launch file.",
      },
      {
        href: "/articles/no-last-day/",
        label: "No Last Day",
        note: "the workflow and trust condition skip offboarding.",
      },
      {
        href: "/articles/scp-deny-is-the-perimeter/",
        label: "The Deny Is the Perimeter",
        note: "a tight door still sits under the role and SCP.",
      },
    ],
  },
]

export const publishedAnatomies = anatomies
  .filter((item) => !item.draft)
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

export function isAnatomyVisible(): boolean {
  return (
    process.env.NODE_ENV === "development" || publishedAnatomies.length > 0
  )
}

export function visibleAnatomies(): Anatomy[] {
  const items =
    process.env.NODE_ENV === "development" ? anatomies : publishedAnatomies
  return [...items].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0
  )
}

export function getAnatomy(slug: string): Anatomy | undefined {
  return anatomies.find((item) => item.slug === slug)
}

export function canViewAnatomy(item: Anatomy): boolean {
  return !item.draft || process.env.NODE_ENV === "development"
}

export function primaryAnatomyTopic(item: Anatomy) {
  return topicBySlug(item.topics[0] ?? "ai-agent-security")
}
