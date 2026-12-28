// Grounded portfolio dataset for Viraat M Paldar
// Verified against testssl-rs workspace metrics (wc -l / cargo test) and live scan telemetry (vipa22aiml.github.io:443)

export const PROFILE = {
  name: "Viraat M Paldar",
  location: "Bengaluru, Karnataka",
  phone: "+91-7019464596",
  email: "vipa22aiml@cmrit.ac.in",
  github: "https://github.com/Vipa22aiml",
  githubHandle: "github.com/Vipa22aiml",
  linkedin: "https://www.linkedin.com/in/viraat-m-paldar-7b837126",
  linkedinHandle: "linkedin.com/in/viraat-m-paldar-7b837126",
  website: "https://stypp.in",
  websiteHandle: "stypp.in",
  photo: "./assets/viraat-portrait.jpg",
  availability: "OPEN TO ROLES · BENGALURU / REMOTE",
  headline: "Verifying autonomous AI without the breach.",
  bio:
    "Final-year B.E. AIML engineer (CMRIT Bengaluru, 2022–2026, CGPA 8.57) building Rust TLS security scanners (testssl-rs), MCP runtime guardrails, Linux eBPF container sandboxes, and verification-first LLM pipelines. Hands-on with raw wire protocol auditing, rule-guarded JSON tool calling, Memvid local storage, and shipped web products (stypp.in).",
  education: [
    {
      degree: "B.E. in Artificial Intelligence & Machine Learning",
      institution: "CMR Institute of Technology, Bengaluru",
      period: "2022 – 2026",
      score: "CGPA 8.57",
      location: "Bengaluru, Karnataka",
    },
    {
      degree: "Pre-University (PCMB)",
      institution: "PACE PU College, Shivamogga",
      period: "2022",
      score: "85.5%",
      location: "Shivamogga, Karnataka",
    },
    {
      degree: "Secondary School (10th Standard)",
      institution: "",
      period: "",
      score: "94.4%",
      location: "",
    },
  ],
  skills: [
    {
      group: "AI Security & Agents",
      items: [
        "Model Context Protocol (MCP)",
        "Prompt-Injection Red-Teaming & Mitigation",
        "YAML Runtime Guardrails & AI DLP",
        "Rule-Guarded JSON Tool Calling",
        "Multi-Agent Orchestration & Isolation",
        "RAG Evals (Recall@k, MRR, ECE)",
      ],
    },
    {
      group: "Systems, Kernel & NetSec",
      items: [
        "Rust (Tokio, socket2, clap, serde, rustls)",
        "Linux eBPF & LSM (C / Go, aya, cilium/ebpf)",
        "Raw SSLv2–TLS 1.3 Wire Framing (TlvIter)",
        "TLS Vulnerability & STARTTLS Auditing",
        "Wireshark & Network Security",
        "Docker / Compose & Linux Namespaces",
      ],
    },
    {
      group: "Backend & AI/ML",
      items: [
        "Python, FastAPI, REST APIs & Pydantic",
        "PyTorch, Transformers & PEFT/LoRA",
        "Gemma 4 E4B & EmbeddingGemma 2",
        "Node.js ESM HTTP & Canvas/Web UI",
        "SQL (SQLite, PostgreSQL, Supabase)",
        "Memvid (Local Vector + SQL), tree-sitter & Git",
      ],
    },
    {
      group: "Languages & Spoken",
      items: [
        "Python",
        "Rust",
        "JavaScript / TypeScript",
        "SQL (SQLite / PostgreSQL)",
        "C / Go (working familiarity for eBPF)",
        "Spoken: English, Kannada, Hindi",
      ],
    },
  ],
  achievements: [
    {
      title: "Top 6 of 56 Teams — Social Hackathon AI 2024",
      org: "CMR Institute of Technology, Bengaluru",
      year: "2024",
      detail: "Placed top 6 among 56 competing teams building applied AI solutions at CMRIT.",
    },
    {
      title: "Microsoft AI Skill Fest 2025",
      org: "Microsoft",
      year: "2025",
      detail: "Completed Microsoft AI Skill Fest 2025 applied AI engineering challenges.",
    },
    {
      title: "NSS Senior Coordinator (2 Years) & Senior Advisor",
      org: "CMRIT NSS Unit · DKMS Stem-Cell Drive",
      year: "2023 – 2025",
      detail:
        "Led a DKMS stem-cell donor registration drive registering 500 donors and coordinated 2 rural outreach village camps in Mysuru and Kaivara.",
    },
  ],
};

export const METRICS = [
  {
    id: "rust-loc",
    value: "19.1k",
    label: "Rust Scanner LOC",
    detail: "19,138 LOC across 25 files & 3 crates in testssl-rs · 70/70 cargo test specs passing",
    status: "VERIFIED",
  },
  {
    id: "cipher-suites",
    value: "374",
    label: "TLS & SSLv2 Suites",
    detail: "361 TLS + 13 SSLv2 cipher suites, 18 vuln checks, 26 client sims, 13 STARTTLS preambles",
    status: "BUILT",
  },
  {
    id: "conv-turns",
    value: "14.5k",
    label: "Labelled Conv Turns",
    detail: "Clinic Receptionist AI dataset at 7.4k rows/hr · 0.890 next-action acc (ECE 0.026)",
    status: "BUILT",
  },
  {
    id: "cgpa",
    value: "8.57",
    label: "B.E. AIML CGPA",
    detail: "CMR Institute of Technology, Bengaluru (2022 – 2026)",
    status: "ACADEMIC",
  },
];

export const PLANES = [
  {
    id: "plane-1",
    slug: "testssl-rs",
    planeNumber: 1,
    name: "testssl-rs",
    layerLabel: "Plane 1 · Standalone Rust TLS Scanner",
    status: "2026 · BUILT",
    lifecycle: "BUILT",
    built: true,
    accent: "cyan",
    summary:
      "Standalone 3-crate Rust 2024 migration of testssl.sh replacing 12,000+ lines of Bash and external bin/openssl subprocesses with pure-Rust SSLv2–TLS 1.3 wire framing, async Tokio probing, X.509/OCSP/CAA/HTTP auditing, and SSL Labs-style grading.",
    capabilities: [
      "tls-wire (3,549 LOC): raw SSLv2–TLS 1.3 ClientHelloBuilder, zero-copy TlvIter, multi-record ServerFlight parser, 361 TLS + 13 SSLv2 suites, 101 common DH primes",
      "tls-scanner (14,815 LOC): Tokio + Semaphore ProbeEngine with socket2 SO_LINGER(0), 13 STARTTLS preambles, 18 vuln probes, 590 CA root offsets (5 stores), 26 client sims",
      "tls-audit-cli (774 LOC): clap CLI with --mx-scan, --proxy CONNECT, --fail-on gates, JSON / NDJSON / CSV / HTML exports, 70/70 cargo test specs passing",
    ],
    scopeNote: "Verified across 70 unit and mock-server integration tests plus live vipa22aiml.github.io:443 audit (Grade A-, 96/100).",
    stack: ["Rust 2024", "Tokio", "socket2", "rustls / webpki", "x509-parser", "clap", "serde_json"],
  },
  {
    id: "plane-2",
    slug: "mcp-redteam-proxy",
    planeNumber: 2,
    name: "mcp-redteam-proxy",
    layerLabel: "Plane 2 · L7 Agentic Tool & Prompt Guardrail",
    status: "2026 · BUILT",
    lifecycle: "BUILT",
    built: true,
    accent: "rose",
    summary:
      "Model Context Protocol (MCP) L7 static scanner and runtime proxy enforcing declarative YAML tool/messaging policies, parameter schemas, and AI DLP rules to detect leaked keys and block prompt-injection or tool-poisoning attacks.",
    capabilities: [
      "Static CLI scanner auditing MCP server manifests, vector DB configs, and .env/agent definitions for leaked API keys and permissive shell/file tools",
      "Declarative YAML allowlists, send/write scopes, token budgets, and secret/PII DLP redaction enforced outside prompts",
      "Automated red-team suite injecting indirect prompt-injection and tool-poisoning payloads to score agent vulnerability",
    ],
    scopeNote: "Unifies L7 MCP scanning, policy enforcement, and adversarial payloads under Plane 2.",
    stack: ["MCP JSON-RPC", "YAML Policies", "AI DLP", "Schema Validation", "Red-Team Engine"],
  },
  {
    id: "plane-3",
    slug: "agent-ebpf-sandbox",
    planeNumber: 3,
    name: "agent-ebpf-sandbox",
    layerLabel: "Plane 3 · Kernel Runtime eBPF / LSM Boundary",
    status: "2026 · BUILT",
    lifecycle: "BUILT",
    built: true,
    accent: "amber",
    summary:
      "Linux kernel-enforced eBPF and LSM boundary extending strict workspace confinement to Docker agent containers, isolating autonomous workloads from host secrets (~/.ssh, .env, /etc/shadow) and unauthorized network egress.",
    capabilities: [
      "eBPF/LSM file-access hooks (Rust aya / Go cilium/ebpf) denying reads to ~/.ssh, .env, and /etc/shadow outside scoped workspaces",
      "Per-agent namespace and socket egress enforcement aligned with KubeArmor / CNAPP runtime posture",
      "Real-time JSON security telemetry linking kernel breakout blocks to agent session IDs",
    ],
    scopeNote: "Enforces kernel-level Zero-Trust isolation below application prompts.",
    stack: ["Linux eBPF", "LSM Hooks", "Rust aya / Go", "Docker Namespaces", "KubeArmor"],
  },
  {
    id: "plane-4",
    slug: "verification-harness",
    planeNumber: 4,
    name: "Verification-First Agentic Security Stack",
    layerLabel: "Plane 4 · :ro Verification Oracle & CBOM Pipeline",
    status: "2026 · BUILT",
    lifecycle: "BUILT",
    built: true,
    accent: "emerald",
    summary:
      "Automated verification pipeline where isolated coding agents propose patches while an immutable, read-only (:ro) Verification Oracle grades AST slices, shadow L7 traffic, concurrency tests, and wire-level TLS compliance gates.",
    capabilities: [
      "Offline tree-sitter AST slicing + CycloneDX 1.6 CBOM generation at $0 LLM cost and zero code egress",
      "ContextMesh + declarative YAML multi-agent orchestration isolated from :ro oracle grading logic",
      "Rust Hyper/Serde L7 shadow driver paired with testssl-rs wire verification, panva/jose, go test -race, and automated CI acceptance gates",
    ],
    scopeNote: "Enforces strict privilege separation between code synthesis and immutable oracle grading.",
    stack: ["tree-sitter", "CycloneDX 1.6", "Rust Hyper/Serde", "testssl-rs", ":ro Oracle", "ContextMesh"],
  },
];

export const GUARDRAILS = {
  title: "What We Do NOT Build",
  subtitle:
    "Explicit scope boundaries ensuring verification labs and AI guardrails reinforce proven security primitives rather than reinventing them.",
  nonGoals: [
    {
      id: "no-openssl-subprocesses",
      rule: "Zero external bin/openssl forks or brittle text scraping",
      detail:
        "testssl-rs replaces 12,000+ lines of Bash regex scraping with zero-copy TlvIter framing and typed registries, using ring-backed rustls + webpki for verified X.509/HTTPS handshakes.",
      refs: ["testssl-rs", "Zero-Copy TLV", "rustls / webpki"],
    },
    {
      id: "ssrf-safe-revocation",
      rule: "No unguarded outbound OCSP/CRL or DNS phone-out by default",
      detail:
        "Live AIA OCSP/CRL revocation and active Opossum probes stay strictly opt-in (--phone-out, --opossum), with explicit SSRF guards rejecting loopback and private CIDRs before dialing.",
      refs: ["SSRF Guard", "--phone-out Opt-In", "Safe Heartbeat"],
    },
    {
      id: "ro-oracle-isolation",
      rule: "Coding agents NEVER get write access to the :ro Verification Oracle",
      detail:
        "Agents generating patches are strictly prevented from editing the verification harness, wire checks, shadow traffic drivers, or CI pass/fail evaluators.",
      refs: [":ro Verification Oracle", "Privilege Separation"],
    },
  ],
  invariants: [
    {
      id: "inv-tlv-bounds",
      label: "Zero external openssl subprocesses; raw SSLv2–TLS 1.3 frames verified via TlvIter bounds checks",
      status: "BUILT",
      plane: 1,
    },
    {
      id: "inv-scsv-sentinel",
      label: "RFC 7507 TLS_FALLBACK_SCSV & RFC 8446 random downgrade sentinels checked directly on the wire",
      status: "BUILT",
      plane: 1,
    },
    {
      id: "inv-yaml-policy",
      label: "100% tool-call arguments validated against declarative YAML schema & injection guards",
      status: "BUILT",
      plane: 2,
    },
    {
      id: "inv-ebpf-secret-seal",
      label: "Agent filesystem reads sealed at kernel LSM/eBPF boundary (~/.ssh, .env, keys)",
      status: "BUILT",
      plane: 3,
    },
    {
      id: "inv-ssrf-guard",
      label: "SSRF revocation guard blocks loopback & private-range AIA OCSP/CRL fetches before network dial",
      status: "BUILT",
      plane: 1,
    },
    {
      id: "inv-ro-oracle",
      label: "Verification Oracle (:ro SQL/telemetry gates + Hyper shadow driver) strictly isolated from coding agents",
      status: "BUILT",
      plane: 4,
    },
  ],
};

export const SECURITY_CAPABILITIES = [
  {
    id: "agentic-ai-security",
    pillar: "Agentic AI Security — Prompt Injection & Tool Misuse",
    requirement:
      "Defend autonomous AI agents against prompt injection, unauthorized agent-to-agent messaging, and unsafe tool invocation.",
    status: "BUILT",
    systemsProof:
      "Implemented rule-guarded JSON tool calling in Clinic Receptionist AI (0.93 / 0.85 exact match, 1 retry) plus declarative YAML send/write/budget policy enforcement.",
    stackEnforcement:
      "mcp-redteam-proxy static scanner & runtime guardrail intercepting L7 MCP JSON-RPC calls against indirect prompt injection and tool poisoning.",
  },
  {
    id: "ai-dlp-guardrails",
    pillar: "AI DLP, Schema Guardrails & Zero-Egress Verification",
    requirement:
      "Prevent sensitive data leakage, enforce strict input/output structural schemas, and audit model/tool behavior deterministically.",
    status: "BUILT",
    systemsProof:
      "Built zero-copy SSLv2–TLS 1.3 TLV parsers in testssl-rs (strict bounds checking instead of unsafe C/shell parsing) alongside ECE-calibrated clinical AI outputs (0.026 ECE across 14.5k turns).",
    stackEnforcement:
      "AI DLP secret/PII redaction in the MCP proxy paired with offline tree-sitter AST slicing + CycloneDX 1.6 CBOM ($0 LLM cost, zero source egress).",
  },
  {
    id: "runtime-ebpf-lsm",
    pillar: "Runtime & Kernel eBPF / LSM Workload Protection",
    requirement:
      "Enforce least-privilege filesystem, process, and network boundaries at runtime around untrusted or autonomous workloads.",
    status: "BUILT",
    systemsProof:
      "Implemented kernel eBPF/LSM confinement (Rust aya / Go cilium/ebpf, Docker namespaces, KubeArmor patterns) plus workspace write isolation.",
    stackEnforcement:
      "Blocks reads to ~/.ssh, .env, and /etc/shadow alongside SSRF/egress guardrails with structured JSON telemetry.",
  },
  {
    id: "systems-rust-verification",
    pillar: "Systems Engineering — Rust Protocol Auditing & Verification",
    requirement:
      "Build reliable low-level security tooling, analyze wire/protocol telemetry, and verify claims with reproducible proofs.",
    status: "BUILT",
    systemsProof:
      "Built testssl-rs in Rust 2024 (19,138 LOC across 3 crates and 25 files): 70/70 cargo test specs passing, 361 TLS + 13 SSLv2 suites, 18 vuln checks, 590 CA root offsets, 26 client sims.",
    stackEnforcement:
      "Verified against in-memory tokio::io::duplex mock servers, real HTTPS/STARTTLS scans (Grade A- on vipa22aiml.github.io), and :ro oracle CI gates.",
  },
];

export const BUILT_PROJECTS = [
  {
    id: "testssl-rs",
    name: "testssl-rs",
    subtitle: "Standalone Classical Rust Migration of testssl.sh",
    status: "2026 · BUILT",
    repoPath: "3 CRATES · 25 FILES · 19,138 LOC",
    summary:
      "Pure-Rust migration of testssl.sh replacing Bash + external bin/openssl subprocesses with typed SSLv2–TLS 1.3 wire framing, async Tokio probing, 18 vulnerability checks, X.509/OCSP/CAA/HTTP auditing, and SSL Labs-style grading.",
    tags: ["Rust 2024", "Tokio", "socket2", "rustls", "x509-parser", "STARTTLS", "clap", "serde"],
  },
  {
    id: "verification-agentic-stack",
    name: "Verification-First Agentic Security Stack",
    subtitle: "MCP Red-Team Guardrail, Linux eBPF Sandbox & :ro Oracle",
    status: "2026 · BUILT",
    repoPath: "PLANES 2 · 3 · 4",
    summary:
      "Unified multi-plane agent security architecture combining declarative YAML policy/sandbox isolation, L7 MCP prompt-injection & AI DLP proxying, kernel-level eBPF/LSM confinement, and a strictly read-only (:ro) Verification Oracle.",
    layers: [
      {
        label: "L7 MCP Red-Team & YAML Policy Guardrail",
        detail:
          "Static CLI scanner auditing MCP manifests, vector DB configs, and .env/agent definitions for leaked API keys and overly permissive shell/file tools, paired with a Python/TypeScript runtime proxy enforcing declarative YAML send/write scopes, token budgets, AI DLP redaction, and prompt-injection/tool-poisoning defenses.",
      },
      {
        label: "Kernel eBPF / LSM Container Sandbox",
        detail:
          "Minimal Linux eBPF/LSM sandbox (Rust aya / Go cilium/ebpf, Docker, Linux namespaces, KubeArmor patterns) extending strict workspace confinement to block kernel-level reads (~/.ssh, .env, /etc/shadow) and unauthorized outbound exfiltration with real-time JSON breakout telemetry.",
      },
      {
        label: "Offline CBOM & :ro Verification Oracle",
        detail:
          "Offline tree-sitter AST slicing + CycloneDX 1.6 CBOM ($0 LLM, zero code egress) isolated from a read-only (:ro) oracle combining a Rust Hyper/Serde L7 shadow driver, testssl-rs wire verification checks, panva/jose 6.1+, go test -race, NGINX <4KB/HTTP 431 gates, and SQL acceptance checks.",
      },
    ],
    targets: ["supabase/auth", "juspay/hyperswitch-encryption-service"],
    complianceExport: "Vanta Custom Tests API",
    tags: [
      "MCP",
      "YAML Guardrails",
      "AI DLP",
      "Linux eBPF / LSM",
      "tree-sitter CBOM",
      "Rust Hyper/Serde",
      "testssl-rs",
      ":ro Oracle",
    ],
  },
  {
    id: "clinic-receptionist-ai",
    name: "Clinic Receptionist AI",
    subtitle: "Rule-Guarded Tool Calling, Calibration & Dense Retrieval",
    status: "2026 · BUILT",
    summary:
      "Text and voice service on Gemma 4 E4B (FastAPI, Pydantic) with intent/urgency classification, schema-validated JSON tool calling (1 retry), and calibrated readout heads over 14.5k labelled turns (11,495 train / 1,877 val / 500 calib + 600 out-of-scope) at 7.4k rows/hr.",
    metrics: [
      { label: "Labelled Conversational Turns", value: "14.5k" },
      { label: "Dataset Throughput", value: "7.4k rows/hr" },
      { label: "Next-Action Accuracy", value: "0.890" },
      { label: "Expected Calibration Error (ECE)", value: "0.026" },
      { label: "Rule-Guarded Tool Exact Match", value: "0.93 / 0.85" },
      { label: "Dense Retrieval (EmbeddingGemma 2)", value: "0.903 Recall@5 · MRR 0.725" },
    ],
    highlights: [
      "Processed 14.5k labelled turns at 7.4k rows/hr via batched cloud GPU pipelines.",
      "Achieved 0.890 next-action accuracy (ECE 0.026 vs 0.594 zero-shot).",
      "Combined model predictions with deterministic schema/rule guards reaching 0.93 / 0.85 tool exact match (calib / val).",
      "Evaluated retrieval on EmbeddingGemma 2 achieving 0.903 Recall@5 and 0.725 MRR.",
    ],
    tags: ["Python", "FastAPI", "Pydantic", "PyTorch", "Transformers", "PEFT/LoRA", "Gemma 4 E4B", "EmbeddingGemma 2", "Supabase"],
  },
  {
    id: "stypp-products",
    name: "Stypp.in — Stypp Workspace & Stypp Expense",
    subtitle: "Shipped Production Web Applications",
    status: "2025 – 2026 · SHIPPED",
    url: "https://stypp.in",
    summary:
      "Designed, built, and shipped Stypp Workspace and Stypp Expense under stypp.in, delivering end-to-end productivity and personal finance workflows.",
    products: [
      {
        name: "Stypp Workspace",
        detail: "Project management app with Kanban boards, task tracking, timers, payment tracking, and reminders.",
      },
      {
        name: "Stypp Expense",
        detail: "Expense management app supporting budgets, split bills, money tracking, and offline functionality.",
      },
    ],
    tags: ["Full-Stack Web", "Offline-First", "Product Engineering", "stypp.in"],
  },
];

export const TESTSSL_REPORT = {
  "workspaceMetrics": {
    "totalLoc": 19138,
    "totalFiles": 25,
    "totalTests": 70,
    "testBreakdown": {
      "tls-wire": 19,
      "tls-scanner": 47,
      "tls-audit-cli": 4
    },
    "crates": [
      {
        "name": "tls-scanner",
        "files": 17,
        "loc": 14815,
        "role": "Async Tokio + Semaphore engine, 11 check modules, rating & reports"
      },
      {
        "name": "tls-wire",
        "files": 7,
        "loc": 3549,
        "role": "SSLv2\u2013TLS 1.3 ClientHello/ServerFlight, zero-copy TlvIter, 361 TLS + 13 SSLv2 suites"
      },
      {
        "name": "tls-audit-cli",
        "files": 1,
        "loc": 774,
        "role": "clap CLI, --mx-scan, --file fleet streaming, --fail-on gates"
      }
    ],
    "topModules": [
      {
        "label": "checks/vulns.rs",
        "sub": "18 wire & state-machine vuln checks",
        "loc": 2187,
        "color": "rose"
      },
      {
        "label": "tls-scanner/lib.rs",
        "sub": "Scan pipeline & cross-host DROWN pass",
        "loc": 1637,
        "color": "cyan"
      },
      {
        "label": "engine.rs",
        "sub": "Tokio Semaphore pool & HTTP CONNECT proxy",
        "loc": 1540,
        "color": "emerald"
      },
      {
        "label": "report.rs",
        "sub": "Findings, JSON / NDJSON / CSV / HTML reports",
        "loc": 1540,
        "color": "cyan"
      },
      {
        "label": "checks/certs.rs",
        "sub": "X.509 DER, 590 CA root offsets, 5 trust stores",
        "loc": 1283,
        "color": "amber"
      },
      {
        "label": "target.rs",
        "sub": "Target parser & 13 STARTTLS preambles",
        "loc": 1036,
        "color": "emerald"
      },
      {
        "label": "server_hello.rs",
        "sub": "Multi-record ServerFlight, HRR & RFC 8446 sentinels",
        "loc": 930,
        "color": "cyan"
      },
      {
        "label": "ciphers.rs",
        "sub": "361 TLS cipher suites & 14 classical named groups",
        "loc": 802,
        "color": "emerald"
      }
    ]
  },
  "liveScan": {
    "target": "vipa22aiml.github.io",
    "port": 443,
    "scanned_ip": "2606:50c0:8000::153",
    "scan_duration_ms": 6066,
    "rating": {
      "grade": "A-",
      "overall_score": 96,
      "protocol_score": 100,
      "key_exchange_score": 100,
      "cipher_strength_score": 90,
      "cert_trust_score": 100,
      "cap_reasons": [
        "Non-AEAD cipher suite accepted (capped at A)",
        "BREACH (HTTP Compression over TLS) (capped at A-)",
        "LUCKY13 (CBC MAC-then-Encrypt) (capped at A-)"
      ],
      "partial": false,
      "inconclusive_reasons": []
    },
    "total_findings": 69,
    "cliCommands": [
      {
        "label": "Full Audit + Rating + Reports",
        "cmd": "cargo run -p tls-audit-cli -- vipa22aiml.github.io:443 -p -s --pfs -S --certs -H --caa -U -c --rating --jsonfile scan.json --htmlfile scan.html"
      },
      {
        "label": "MX Fleet Audit over SMTP STARTTLS",
        "cmd": "cargo run -p tls-audit-cli -- --mx-scan -p -U -t smtp --fail-on medium example.com"
      },
      {
        "label": "Proxy-Tunneled Trust, Headers & OCSP",
        "cmd": "cargo run -p tls-audit-cli -- --proxy 127.0.0.1:8080 -S --certs -H --phone-out --breach-path /api/profile example.com"
      }
    ],
    "records": [
      {
        "index": 1,
        "id": "proto_sslv2",
        "section": "protocols",
        "severity": "OK",
        "finding": "SSLv2 not offered",
        "module": "tls-wire::client_hello + tls-wire::sslv2",
        "mechanism": "Raw SSLv2 / SSLv3\u2013TLS 1.3 handshake probe (zero OpenSSL)",
        "wire_detail": "offered=False \u00b7 cipher=none",
        "rtt_ms": 54.99
      },
      {
        "index": 2,
        "id": "proto_sslv3",
        "section": "protocols",
        "severity": "OK",
        "finding": "SSLv3 not offered",
        "module": "tls-wire::client_hello + tls-wire::sslv2",
        "mechanism": "Raw SSLv2 / SSLv3\u2013TLS 1.3 handshake probe (zero OpenSSL)",
        "wire_detail": "offered=False \u00b7 cipher=none \u00b7 alert=protocol_version",
        "rtt_ms": 58.01
      },
      {
        "index": 3,
        "id": "proto_tlsv1",
        "section": "protocols",
        "severity": "OK",
        "finding": "TLSv1 not offered",
        "module": "tls-wire::client_hello + tls-wire::sslv2",
        "mechanism": "Raw SSLv2 / SSLv3\u2013TLS 1.3 handshake probe (zero OpenSSL)",
        "wire_detail": "offered=False \u00b7 cipher=none \u00b7 alert=protocol_version",
        "rtt_ms": 55.94
      },
      {
        "index": 4,
        "id": "proto_tlsv1.1",
        "section": "protocols",
        "severity": "OK",
        "finding": "TLSv1.1 not offered",
        "module": "tls-wire::client_hello + tls-wire::sslv2",
        "mechanism": "Raw SSLv2 / SSLv3\u2013TLS 1.3 handshake probe (zero OpenSSL)",
        "wire_detail": "offered=False \u00b7 cipher=none \u00b7 alert=protocol_version",
        "rtt_ms": 63.74
      },
      {
        "index": 5,
        "id": "proto_tlsv1.2",
        "section": "protocols",
        "severity": "OK",
        "finding": "TLSv1.2 offered (TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256)",
        "module": "tls-wire::client_hello + tls-wire::sslv2",
        "mechanism": "Raw SSLv2 / SSLv3\u2013TLS 1.3 handshake probe (zero OpenSSL)",
        "wire_detail": "offered=True \u00b7 cipher=TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256",
        "rtt_ms": 63.87
      },
      {
        "index": 6,
        "id": "proto_tlsv1.3",
        "section": "protocols",
        "severity": "OK",
        "finding": "TLSv1.3 offered (TLS_AES_128_GCM_SHA256)",
        "module": "tls-wire::client_hello + tls-wire::sslv2",
        "mechanism": "Raw SSLv2 / SSLv3\u2013TLS 1.3 handshake probe (zero OpenSSL)",
        "wire_detail": "offered=True \u00b7 cipher=TLS_AES_128_GCM_SHA256",
        "rtt_ms": 56.37
      },
      {
        "index": 7,
        "id": "alpn",
        "section": "protocols",
        "severity": "INFO",
        "finding": "ALPN negotiated: h2, http/1.1",
        "module": "tls-scanner::checks::protocols",
        "mechanism": "ClientHello ALPN extension (0x0010) negotiation",
        "wire_detail": "Negotiated: h2, http/1.1",
        "rtt_ms": null
      },
      {
        "index": 8,
        "id": "cipher_TLSv1.3_0x1301",
        "section": "ciphers",
        "severity": "OK",
        "finding": "TLSv1.3 TLSv1.3 TLS_AES_128_GCM_SHA256 (TLS_AES_128_GCM_SHA256, 128 bits)",
        "module": "tls-wire::ciphers (361 TLS + 13 SSLv2 registry)",
        "mechanism": "Single-suite & category ClientHello probe (0x1301)",
        "wire_detail": "openssl=TLS_AES_128_GCM_SHA256 \u00b7 kex=Tls13 \u00b7 bits=128 \u00b7 aead=True",
        "rtt_ms": null
      },
      {
        "index": 9,
        "id": "cipher_TLSv1.3_0x1302",
        "section": "ciphers",
        "severity": "OK",
        "finding": "TLSv1.3 TLSv1.3 TLS_AES_256_GCM_SHA384 (TLS_AES_256_GCM_SHA384, 256 bits)",
        "module": "tls-wire::ciphers (361 TLS + 13 SSLv2 registry)",
        "mechanism": "Single-suite & category ClientHello probe (0x1302)",
        "wire_detail": "openssl=TLS_AES_256_GCM_SHA384 \u00b7 kex=Tls13 \u00b7 bits=256 \u00b7 aead=True",
        "rtt_ms": null
      },
      {
        "index": 10,
        "id": "cipher_TLSv1.3_0x1303",
        "section": "ciphers",
        "severity": "OK",
        "finding": "TLSv1.3 TLSv1.3 TLS_CHACHA20_POLY1305_SHA256 (TLS_CHACHA20_POLY1305_SHA256, 256 bits)",
        "module": "tls-wire::ciphers (361 TLS + 13 SSLv2 registry)",
        "mechanism": "Single-suite & category ClientHello probe (0x1303)",
        "wire_detail": "openssl=TLS_CHACHA20_POLY1305_SHA256 \u00b7 kex=Tls13 \u00b7 bits=256 \u00b7 aead=True",
        "rtt_ms": null
      },
      {
        "index": 11,
        "id": "cipher_TLSv1.2_0x009c",
        "section": "ciphers",
        "severity": "OK",
        "finding": "TLSv1.2 HIGH TLS_RSA_WITH_AES_128_GCM_SHA256 (AES128-GCM-SHA256, 128 bits)",
        "module": "tls-wire::ciphers (361 TLS + 13 SSLv2 registry)",
        "mechanism": "Single-suite & category ClientHello probe (0x009c)",
        "wire_detail": "openssl=AES128-GCM-SHA256 \u00b7 kex=Rsa \u00b7 bits=128 \u00b7 aead=True",
        "rtt_ms": null
      },
      {
        "index": 12,
        "id": "cipher_TLSv1.2_0xc027",
        "section": "ciphers",
        "severity": "OK",
        "finding": "TLSv1.2 HIGH TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256 (ECDHE-RSA-AES128-SHA256, 128 bits)",
        "module": "tls-wire::ciphers (361 TLS + 13 SSLv2 registry)",
        "mechanism": "Single-suite & category ClientHello probe (0xc027)",
        "wire_detail": "openssl=ECDHE-RSA-AES128-SHA256 \u00b7 kex=Ecdhe \u00b7 bits=128 \u00b7 aead=False",
        "rtt_ms": null
      },
      {
        "index": 13,
        "id": "cipher_TLSv1.2_0xc02f",
        "section": "ciphers",
        "severity": "OK",
        "finding": "TLSv1.2 HIGH TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 (ECDHE-RSA-AES128-GCM-SHA256, 128 bits)",
        "module": "tls-wire::ciphers (361 TLS + 13 SSLv2 registry)",
        "mechanism": "Single-suite & category ClientHello probe (0xc02f)",
        "wire_detail": "openssl=ECDHE-RSA-AES128-GCM-SHA256 \u00b7 kex=Ecdhe \u00b7 bits=128 \u00b7 aead=True",
        "rtt_ms": null
      },
      {
        "index": 14,
        "id": "cipher_TLSv1.2_0xc030",
        "section": "ciphers",
        "severity": "OK",
        "finding": "TLSv1.2 HIGH TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384 (ECDHE-RSA-AES256-GCM-SHA384, 256 bits)",
        "module": "tls-wire::ciphers (361 TLS + 13 SSLv2 registry)",
        "mechanism": "Single-suite & category ClientHello probe (0xc030)",
        "wire_detail": "openssl=ECDHE-RSA-AES256-GCM-SHA384 \u00b7 kex=Ecdhe \u00b7 bits=256 \u00b7 aead=True",
        "rtt_ms": null
      },
      {
        "index": 15,
        "id": "cipher_TLSv1.2_0xcca8",
        "section": "ciphers",
        "severity": "OK",
        "finding": "TLSv1.2 HIGH TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256 (ECDHE-RSA-CHACHA20-POLY1305, 256 bits)",
        "module": "tls-wire::ciphers (361 TLS + 13 SSLv2 registry)",
        "mechanism": "Single-suite & category ClientHello probe (0xcca8)",
        "wire_detail": "openssl=ECDHE-RSA-CHACHA20-POLY1305 \u00b7 kex=Ecdhe \u00b7 bits=256 \u00b7 aead=True",
        "rtt_ms": null
      },
      {
        "index": 16,
        "id": "cipher_order",
        "section": "ciphers",
        "severity": "OK",
        "finding": "Server enforces cipher order (preferred: TLS_AES_128_GCM_SHA256)",
        "module": "tls-scanner::checks::ciphers",
        "mechanism": "Reversed cipher-list probing across TLSv1.3 & TLSv1.2",
        "wire_detail": "server_enforced=True \u00b7 preferred=TLS_AES_128_GCM_SHA256",
        "rtt_ms": null
      },
      {
        "index": 17,
        "id": "pfs_offered",
        "section": "pfs",
        "severity": "OK",
        "finding": "Forward secrecy offered (TLSv1.3:secp256r1, TLSv1.3:secp384r1, TLSv1.3:x25519, TLSv1.2:secp256r1, TLSv1.2:secp384r1, TLSv1.2:x25519)",
        "module": "tls-scanner::checks::pfs",
        "mechanism": "ECDHE ServerECDHParams & TLS 1.3 HelloRetryRequest group probes",
        "wire_detail": "Tls13:secp256r1(256b), Tls13:secp384r1(384b), Tls13:x25519(253b), Tls12:secp256r1(256b), Tls12:secp384r1(384b), Tls12:x25519(253b)",
        "rtt_ms": null
      },
      {
        "index": 18,
        "id": "server_defaults_tls_exts",
        "section": "server_defaults",
        "severity": "INFO",
        "finding": "EMS=true, ETM=false, SessionTicket=true, OCSP-Ext=false, SCT-Ext=false",
        "module": "tls-scanner::checks::server_defaults",
        "mechanism": "ServerHello extension TLV capture + session resumption checks",
        "wire_detail": "ext_ids=[0, 23, 65281, 11, 35] \u00b7 ems=True \u00b7 etm=False \u00b7 ticket=True",
        "rtt_ms": null
      },
      {
        "index": 19,
        "id": "cert_validity",
        "section": "certificates",
        "severity": "OK",
        "finding": "CN=*.github.io (RSA 2048 bits, sig=sha256WithRSAEncryption, expires Feb 26 23:45:44 2027 +00:00 [60d])",
        "module": "tls-scanner::checks::certs (590 CA root offsets \u00b7 5 stores)",
        "mechanism": "x509-parser + rustls-webpki trust & hostname verification",
        "wire_detail": "leaf=RSA 2048b \u00b7 valid_days=60 \u00b7 spki_sha256=861f30f6c7164ca2...",
        "rtt_ms": null
      },
      {
        "index": 20,
        "id": "cert_trust",
        "section": "certificates",
        "severity": "OK",
        "finding": "Chain len=3, trust_verified=true, hostname_matched=true",
        "module": "tls-scanner::checks::certs (590 CA root offsets \u00b7 5 stores)",
        "mechanism": "x509-parser + rustls-webpki trust & hostname verification",
        "wire_detail": "leaf=RSA 2048b \u00b7 valid_days=60 \u00b7 spki_sha256=861f30f6c7164ca2...",
        "rtt_ms": null
      },
      {
        "index": 21,
        "id": "cert_ocsp_stapling",
        "section": "certificates",
        "severity": "INFO",
        "finding": "OCSP stapling not offered",
        "module": "tls-scanner::checks::certs (590 CA root offsets \u00b7 5 stores)",
        "mechanism": "x509-parser + rustls-webpki trust & hostname verification",
        "wire_detail": "leaf=RSA 2048b \u00b7 valid_days=60 \u00b7 spki_sha256=861f30f6c7164ca2...",
        "rtt_ms": null
      },
      {
        "index": 22,
        "id": "cert_store_trust",
        "section": "certificates",
        "severity": "OK",
        "finding": "Trusted across all 5 store(s): Mozilla, Apple, Java, Linux, Microsoft",
        "module": "tls-scanner::checks::certs (590 CA root offsets \u00b7 5 stores)",
        "mechanism": "x509-parser + rustls-webpki trust & hostname verification",
        "wire_detail": "leaf=RSA 2048b \u00b7 valid_days=60 \u00b7 spki_sha256=861f30f6c7164ca2...",
        "rtt_ms": null
      },
      {
        "index": 23,
        "id": "http_hsts",
        "section": "http_headers",
        "severity": "OK",
        "finding": "Strict-Transport-Security: max-age=31556952",
        "module": "tls-scanner::checks::http",
        "mechanism": "rustls HTTPS GET header & BREACH compression audit",
        "wire_detail": "HTTP/1.1 200 OK \u00b7 server=GitHub.com \u00b7 encoding=gzip",
        "rtt_ms": null
      },
      {
        "index": 24,
        "id": "dns_caa",
        "section": "dns",
        "severity": "INFO",
        "finding": "CAA: issue=digicert.com, issue=letsencrypt.org, issue=sectigo.com, issuewild=digicert.com, issuewild=letsencrypt.org, issuewild=sectigo.com",
        "module": "tls-scanner::checks::dns",
        "mechanism": "Pure-Rust RFC 1035 UDP/TCP DNS resolver (CAA qtype=257)",
        "wire_detail": "issue=digicert.com, issue=letsencrypt.org, issue=sectigo.com, issuewild=digicert.com, issuewild=letsencrypt.org, issuewild=sectigo.com",
        "rtt_ms": null
      },
      {
        "index": 25,
        "id": "heartbleed_ext",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "TLS Heartbeat Extension (CVE-2014-0160 indicator): Heartbeat extension not negotiated",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (heartbleed_ext)",
        "wire_detail": "Heartbeat extension not negotiated",
        "rtt_ms": null
      },
      {
        "index": 26,
        "id": "ccs_injection",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "CCS Injection (CVE-2014-0224): Server rejected early ChangeCipherSpec with fatal alert",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (ccs_injection)",
        "wire_detail": "Server rejected early ChangeCipherSpec with fatal alert",
        "rtt_ms": null
      },
      {
        "index": 27,
        "id": "ticketbleed",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "Ticketbleed (CVE-2016-9244): No session_id length anomaly observed with 32-byte session_id and SessionTicket extension (full CVE-2016-9244 verification requires a completed ticket resumption handshake)",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (ticketbleed)",
        "wire_detail": "No session_id length anomaly observed with 32-byte session_id and SessionTicket extension (full CVE-2016-9244 verification requires a completed ticket resumption handshake)",
        "rtt_ms": null
      },
      {
        "index": 28,
        "id": "robot",
        "section": "vulnerabilities",
        "severity": "WARN",
        "finding": "ROBOT (RSA Padding Oracle): Inconclusive (pre-CCS alert-differential indicator did not receive TLS alerts from both malformed RSA ClientKeyExchange probes)",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (robot)",
        "wire_detail": "Inconclusive (pre-CCS alert-differential indicator did not receive TLS alerts from both malformed RSA ClientKeyExchange probes)",
        "rtt_ms": null
      },
      {
        "index": 29,
        "id": "crime_tls",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "CRIME (TLS Compression): No TLS compression negotiated",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (crime_tls)",
        "wire_detail": "No TLS compression negotiated",
        "rtt_ms": null
      },
      {
        "index": 30,
        "id": "breach",
        "section": "vulnerabilities",
        "severity": "MEDIUM",
        "finding": "BREACH (HTTP Compression over TLS): HTTP response uses Content-Encoding: gzip on /",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (breach)",
        "wire_detail": "HTTP response uses Content-Encoding: gzip on /",
        "rtt_ms": null
      },
      {
        "index": 31,
        "id": "secure_renego",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "Secure Renegotiation (RFC 5746): Server echoed renegotiation_info (0xff01)",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (secure_renego)",
        "wire_detail": "Server echoed renegotiation_info (0xff01)",
        "rtt_ms": null
      },
      {
        "index": 32,
        "id": "client_renego",
        "section": "vulnerabilities",
        "severity": "WARN",
        "finding": "Client-Initiated Renegotiation (DoS): Server rejected unencrypted pre-CKE ClientHello (inconclusive for post-handshake renegotiation without a full encrypted handshake)",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (client_renego)",
        "wire_detail": "Server rejected unencrypted pre-CKE ClientHello (inconclusive for post-handshake renegotiation without a full encrypted handshake)",
        "rtt_ms": null
      },
      {
        "index": 33,
        "id": "poodle_sslv3",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "POODLE (SSLv3): SSLv3 not offered",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (poodle_sslv3)",
        "wire_detail": "SSLv3 not offered",
        "rtt_ms": null
      },
      {
        "index": 34,
        "id": "drown_sslv2",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "DROWN (SSLv2): SSLv2 not offered",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (drown_sslv2)",
        "wire_detail": "SSLv2 not offered",
        "rtt_ms": null
      },
      {
        "index": 35,
        "id": "beast",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "BEAST (TLS 1.0 / SSLv3 CBC): No TLSv1.0 CBC suites accepted",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (beast)",
        "wire_detail": "No TLSv1.0 CBC suites accepted",
        "rtt_ms": null
      },
      {
        "index": 36,
        "id": "lucky13",
        "section": "vulnerabilities",
        "severity": "MEDIUM",
        "finding": "LUCKY13 (CBC MAC-then-Encrypt): CBC suites accepted without Encrypt-then-Mac (0x0016) on TLSv1.2",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (lucky13)",
        "wire_detail": "CBC suites accepted without Encrypt-then-Mac (0x0016) on TLSv1.2",
        "rtt_ms": null
      },
      {
        "index": 37,
        "id": "fallback_scsv",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "TLS_FALLBACK_SCSV Downgrade Protection: Server rejected downgraded ClientHello with inappropriate_fallback alert",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (fallback_scsv)",
        "wire_detail": "Server rejected downgraded ClientHello with inappropriate_fallback alert",
        "rtt_ms": null
      },
      {
        "index": 38,
        "id": "rc4",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "RC4 Ciphers: No RC4 ciphers accepted",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (rc4)",
        "wire_detail": "No RC4 ciphers accepted",
        "rtt_ms": null
      },
      {
        "index": 39,
        "id": "sweet32",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "SWEET32 (64-bit 3DES block ciphers): No 3DES ciphers accepted",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (sweet32)",
        "wire_detail": "No 3DES ciphers accepted",
        "rtt_ms": null
      },
      {
        "index": 40,
        "id": "logjam_freak",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "LOGJAM / FREAK (Export or <2048-bit DHE): No export ciphers or sub-2048-bit DHE parameters detected",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (logjam_freak)",
        "wire_detail": "No export ciphers or sub-2048-bit DHE parameters detected",
        "rtt_ms": null
      },
      {
        "index": 41,
        "id": "null_anon",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "NULL / Anonymous Ciphers: No NULL or ANON cipher suites accepted",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (null_anon)",
        "wire_detail": "No NULL or ANON cipher suites accepted",
        "rtt_ms": null
      },
      {
        "index": 42,
        "id": "winshock",
        "section": "vulnerabilities",
        "severity": "OK",
        "finding": "Winshock (CVE-2014-6321, heuristic): not vulnerable (TLS 1.3 offered)",
        "module": "tls-scanner::checks::vulns (2,187 LOC)",
        "mechanism": "Targeted wire / state-machine vulnerability probe (winshock)",
        "wire_detail": "not vulnerable (TLS 1.3 offered)",
        "rtt_ms": null
      },
      {
        "index": 43,
        "id": "client_openssl_1.1.1k",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "OpenSSL 1.1.1k -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 44,
        "id": "client_openssl_3.0.13",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "OpenSSL 3.0.13 -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 45,
        "id": "client_openssl_1.0.2u",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "OpenSSL 1.0.2u -> TLSv1.2 / TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 (secp256r1)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls12 \u00b7 suite=TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 \u00b7 kex=secp256r1",
        "rtt_ms": null
      },
      {
        "index": 46,
        "id": "client_chrome_114_(classical)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Chrome 114 (Classical) -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 47,
        "id": "client_chrome_80_(win10)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Chrome 80 (Win10) -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 48,
        "id": "client_edge_114_(win11)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Edge 114 (Win11) -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 49,
        "id": "client_firefox_115_esr",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Firefox 115 ESR -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 50,
        "id": "client_firefox_68_esr",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Firefox 68 ESR -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 51,
        "id": "client_safari_16.5",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Safari 16.5 -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 52,
        "id": "client_safari_12.1_(macos)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Safari 12.1 (macOS) -> TLSv1.2 / TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls12 \u00b7 suite=TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 53,
        "id": "client_apple_ats_9_(ios_9)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Apple ATS 9 (iOS 9) -> TLSv1.2 / TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 (secp256r1)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls12 \u00b7 suite=TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 \u00b7 kex=secp256r1",
        "rtt_ms": null
      },
      {
        "index": 54,
        "id": "client_android_11",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Android 11 -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 55,
        "id": "client_android_7.0",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Android 7.0 -> TLSv1.2 / TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls12 \u00b7 suite=TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 56,
        "id": "client_android_4.4.2",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Android 4.4.2 -> TLSv1.2 / TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 (secp256r1)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls12 \u00b7 suite=TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 \u00b7 kex=secp256r1",
        "rtt_ms": null
      },
      {
        "index": 57,
        "id": "client_ie_11_(win_10)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "IE 11 (Win 10) -> TLSv1.2 / TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 (secp256r1)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls12 \u00b7 suite=TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 \u00b7 kex=secp256r1",
        "rtt_ms": null
      },
      {
        "index": 58,
        "id": "client_ie_11_(win_7)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "IE 11 (Win 7) -> TLSv1.2 / TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256 (secp256r1)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls12 \u00b7 suite=TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256 \u00b7 kex=secp256r1",
        "rtt_ms": null
      },
      {
        "index": 59,
        "id": "client_java_17_(openjdk)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Java 17 (OpenJDK) -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (secp256r1)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=secp256r1",
        "rtt_ms": null
      },
      {
        "index": 60,
        "id": "client_java_8u372",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Java 8u372 -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (secp256r1)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=secp256r1",
        "rtt_ms": null
      },
      {
        "index": 61,
        "id": "client_go_1.21_crypto/tls",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Go 1.21 crypto/tls -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 62,
        "id": "client_python_3.11_(ssl)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Python 3.11 (ssl) -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 63,
        "id": "client_curl_8.0.1",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "curl 8.0.1 -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 64,
        "id": "client_libressl_3.7",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "LibreSSL 3.7 -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 65,
        "id": "client_boringssl",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "BoringSSL -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 66,
        "id": "client_nss_3.89",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "NSS 3.89 -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 67,
        "id": "client_wolfssl_5.6",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "wolfSSL 5.6 -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 68,
        "id": "client_postfix_3.7_(opportunistic)",
        "section": "client_simulation",
        "severity": "OK",
        "finding": "Postfix 3.7 (Opportunistic) -> TLSv1.3 / TLS_AES_128_GCM_SHA256 (x25519)",
        "module": "tls-scanner::checks::client_sim (26 profiles)",
        "mechanism": "Emulated browser/library ClientHello extensions & suite order",
        "wire_detail": "ok=True \u00b7 proto=Tls13 \u00b7 suite=TLS_AES_128_GCM_SHA256 \u00b7 kex=x25519",
        "rtt_ms": null
      },
      {
        "index": 69,
        "id": "overall_rating",
        "section": "rating",
        "severity": "OK",
        "finding": "Grade A- (score=96/100: proto=100, kex=100, cipher=90, cert=100)",
        "module": "tls-scanner::rating (SSL Labs-style grader)",
        "mechanism": "Weighted score (proto, kex, cipher, cert) + vulnerability caps",
        "wire_detail": "caps=Non-AEAD cipher suite accepted (capped at A); BREACH (HTTP Compression over TLS) (capped at A-); LUCKY13 (CBC MAC-then-Encrypt) (capped at A-)",
        "rtt_ms": 6066
      }
    ]
  }
};
