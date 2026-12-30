/**
 * Portfolio Configuration — Edit this single file to personalize the entire website.
 * Replace the sample profile ("Alex Rivera"), projects, experience, and links with your own details.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Alex Rivera",
    monogram: "AR",
    role: "Staff Software Engineer",
    headline: "Building resilient systems & thoughtful interfaces.",
    headlineAccent: "thoughtful interfaces.",
    summary:
      "Full-stack engineer focused on high-throughput distributed backends, low-latency web apps, and accessible design systems. Currently crafting developer infrastructure from San Francisco.",
    location: "San Francisco, CA",
    timezone: "America/Los_Angeles",
    availability: "Available for select roles & advisory",
    available: true,
    email: "hello@alexrivera.dev",
    github: "https://github.com/example",
    linkedin: "https://linkedin.com/in/example",
    x: "https://x.com/example",
    resumeUrl: "#contact",
    portrait: "./assets/studio-desk.jpg",
    portraitCaption: "Workspace · San Francisco, CA",
  },

  metrics: [
    { value: "7+ yrs", label: "Engineering experience" },
    { value: "32", label: "Production systems shipped" },
    { value: "4.6k", label: "Open-source GitHub stars" },
    { value: "99.98%", label: "Reliability benchmark" },
  ],

  consoleTabs: {
    "profile.ts": {
      language: "TypeScript",
      lines: [
        { k: "export const ", v: "engineer = {", cls: "tok-keyword" },
        { k: "  name: ", v: '"Alex Rivera",', cls: "tok-string" },
        { k: "  role: ", v: '"Staff Full-Stack Engineer",', cls: "tok-string" },
        { k: "  focus: [", v: '"Systems", "DX", "UI Craft"],', cls: "tok-accent" },
        { k: "  languages: [", v: '"TypeScript", "Go", "Rust", "SQL"],', cls: "tok-string" },
        { k: "  openToWork: ", v: "true,", cls: "tok-bool" },
        { k: "  location: ", v: '"San Francisco, CA"', cls: "tok-string" },
        { k: "};", v: "", cls: "tok-keyword" },
      ],
    },
    "now.json": {
      language: "JSON",
      lines: [
        { k: "{", v: "", cls: "tok-muted" },
        { k: '  "building": ', v: '"Distributed trace query engine",', cls: "tok-string" },
        { k: '  "exploring": ', v: '"Local-first CRDT sync protocols",', cls: "tok-string" },
        { k: '  "reading": ', v: '"Designing Data-Intensive Apps",', cls: "tok-string" },
        { k: '  "latencyBudget": ', v: '"< 50ms p95",', cls: "tok-accent" },
        { k: '  "updated": ', v: '"Dec 2026"', cls: "tok-muted" },
        { k: "}", v: "", cls: "tok-muted" },
      ],
    },
    "links.sh": {
      language: "Shell",
      lines: [
        { k: "$ ", v: "whoami --links", cls: "tok-accent" },
        { k: "github    ", v: "github.com/example", cls: "tok-string" },
        { k: "linkedin  ", v: "linkedin.com/in/example", cls: "tok-string" },
        { k: "email     ", v: "hello@alexrivera.dev", cls: "tok-string" },
        { k: "gpg       ", v: "4F9A 2C11 E830 7B21", cls: "tok-muted" },
        { k: "$ ", v: "echo 'Let’s build something durable.'", cls: "tok-accent" },
      ],
    },
  },

  projects: [
    {
      id: "pulseboard",
      index: "01",
      title: "Pulseboard",
      category: "Systems",
      year: "2026",
      badge: "120k events/sec",
      image: "./assets/project-pulseboard.jpg",
      summary:
        "Real-time distributed tracing and latency observability dashboard built for high-volume microservice fleets.",
      role: "Lead Architect & Full-Stack",
      timeline: "6 months",
      stack: ["Go", "ClickHouse", "React", "TypeScript", "WebSockets"],
      liveUrl: "https://example.com/pulseboard",
      repoUrl: "https://github.com/example/pulseboard",
      problem:
        "Engineering teams were drowning in delayed log pipelines with 45-second ingestion lag during production incidents, making root-cause isolation painfully slow.",
      solution:
        "Designed a lock-free Go ingestion gateway streaming OpenTelemetry spans directly into ClickHouse materialized views, paired with a virtualized 60fps canvas timeline client.",
      impact: [
        "Reduced p99 trace query latency from 4.8s to 180ms across 120k spans/sec.",
        "Cut cloud observability spend by 41% compared to third-party SaaS tooling.",
        "Adopted by 14 internal product squads with zero unplanned downtime.",
      ],
    },
    {
      id: "relay",
      index: "02",
      title: "Relay Workspace",
      category: "Developer Tools",
      year: "2025",
      badge: "Local-first",
      image: "./assets/project-relay.jpg",
      summary:
        "Keyboard-driven collaborative API client and code-diff workspace with offline sync and instant environment sharing.",
      role: "Creator & Principal Engineer",
      timeline: "4 months",
      stack: ["TypeScript", "Rust", "SQLite", "CRDT", "Tailwind CSS"],
      liveUrl: "https://example.com/relay",
      repoUrl: "https://github.com/example/relay",
      problem:
        "Cloud-only API debugging tools felt sluggish, broke offline, and leaked sensitive environment configs across sprawling shared collections.",
      solution:
        "Built a local-first sync engine using SQLite and conflict-free replicated state, encrypted end-to-end with WebCrypto, wrapped in a crisp sub-16ms keyboard command interface.",
      impact: [
        "Sub-12ms cold startup and instant zero-spinner request switching.",
        "Grew to 2,800+ GitHub stars and 42 external community contributors.",
        "Featured on top developer newsletters with 18k monthly active users.",
      ],
    },
    {
      id: "kinetix",
      index: "03",
      title: "Kinetix Stream",
      category: "Full-Stack",
      year: "2025",
      badge: "99.99% SLA",
      image: "./assets/project-kinetix.jpg",
      summary:
        "High-throughput financial telemetry pipeline and real-time anomaly detection engine for multi-region workloads.",
      role: "Staff Backend Engineer",
      timeline: "8 months",
      stack: ["Rust", "Kafka", "PostgreSQL", "Next.js", "Terraform"],
      liveUrl: "https://example.com/kinetix",
      repoUrl: "https://github.com/example/kinetix",
      problem:
        "Legacy batch reconciliation jobs created multi-hour blind spots for fraud and settlement teams operating across three global cloud regions.",
      solution:
        "Replaced nightly cron pipelines with a deterministic Rust stream processor backed by Kafka partitioning, automated replay tooling, and a live operational cockpit.",
      impact: [
        "Processed $1.4B+ in monthly telemetry volume with sub-second alerting.",
        "Eliminated 92% of manual reconciliation escalations for ops engineers.",
        "Passed SOC 2 Type II audit with full immutable event lineage.",
      ],
    },
    {
      id: "foundry-ui",
      index: "04",
      title: "Foundry UI",
      category: "Open Source",
      year: "2024",
      badge: "1.8k stars",
      image: "./assets/project-foundry.jpg",
      summary:
        "Zero-runtime, WCAG AA accessible React primitive library and design-token documentation built for product speed.",
      role: "Maintainer & Design Engineer",
      timeline: "Ongoing",
      stack: ["React", "TypeScript", "CSS Variables", "ARIA", "Storybook"],
      liveUrl: "https://example.com/foundry-ui",
      repoUrl: "https://github.com/example/foundry-ui",
      problem:
        "Product teams repeatedly rebuilt complex focus-trapped dialogs, comboboxes, and theme tokens with inconsistent keyboard accessibility.",
      solution:
        "Authored 36 composable headless primitives with strict keyboard navigation, RTL support, tree-shakeable ESM bundles, and interactive live API sandboxes.",
      impact: [
        "Under 4.2kB gzipped core bundle with zero runtime CSS-in-JS overhead.",
        "Reduced average UI feature delivery time by 35% across partner teams.",
        "100% automated Playwright accessibility coverage across all components.",
      ],
    },
  ],

  principles: [
    {
      num: "01",
      title: "Performance is a feature",
      body: "Fast software feels calm and trustworthy. I measure latency budgets early, eliminate accidental waterfalls, and profile the real critical path.",
    },
    {
      num: "02",
      title: "Systems over one-off fixes",
      body: "Reliable architectures emerge from clear invariants, strong types, observable failure modes, and thoughtful primitives that scale with teams.",
    },
    {
      num: "03",
      title: "Craft in the last 10%",
      body: "Keyboard ergonomics, micro-interactions, empty states, and crisp typographic rhythm turn competent engineering into tools people genuinely enjoy.",
    },
  ],

  experience: [
    {
      period: "2024 — Present",
      role: "Staff Software Engineer",
      company: "Northstar Systems",
      location: "San Francisco, CA",
      summary:
        "Leading the observability and developer platform group. Architected the real-time trace ingestion pipeline serving 120k events/sec and mentored a cross-functional team of 9 engineers.",
      stack: ["Go", "ClickHouse", "TypeScript", "Kubernetes"],
    },
    {
      period: "2021 — 2024",
      role: "Senior Full-Stack Engineer",
      company: "Meridian Cloud",
      location: "Remote",
      summary:
        "Owned the collaborative dashboard experience, design system migration, and edge-cached GraphQL gateway. Improved core web vitals LCP from 3.4s to 0.9s across 80k daily users.",
      stack: ["React", "Next.js", "Node.js", "PostgreSQL"],
    },
    {
      period: "2019 — 2021",
      role: "Software Engineer",
      company: "Aperture Labs",
      location: "Seattle, WA",
      summary:
        "Built internal CI visualization tools, billing reconciliation services, and automated canary deployment workflows that cut release rollback time by 70%.",
      stack: ["Python", "Docker", "AWS", "Redis"],
    },
  ],

  stack: [
    {
      category: "Languages",
      description: "Daily drivers & systems foundations",
      items: ["TypeScript", "Go", "Rust", "Python", "SQL", "HTML / CSS"],
    },
    {
      category: "Frontend & UI",
      description: "Accessible, fluid product interfaces",
      items: ["React", "Next.js", "Design Systems", "WebGL / Canvas", "ARIA & A11y", "Framer Motion"],
    },
    {
      category: "Backend & Systems",
      description: "Resilient APIs & streaming engines",
      items: ["Node.js", "gRPC", "GraphQL", "Kafka", "OpenTelemetry", "WebSockets"],
    },
    {
      category: "Data & Infra",
      description: "Storage, observability & deployment",
      items: ["PostgreSQL", "ClickHouse", "Redis", "Docker", "Kubernetes", "Terraform"],
    },
  ],

  writing: [
    {
      date: "Nov 2026",
      readTime: "7 min read",
      title: "Designing sub-200ms trace queries over billions of OpenTelemetry spans",
      tag: "Systems",
      url: "https://example.com/writing/otel-trace-queries",
    },
    {
      date: "Aug 2026",
      readTime: "5 min read",
      title: "Why local-first software changes how developers perceive speed",
      tag: "Architecture",
      url: "https://example.com/writing/local-first-speed",
    },
    {
      date: "Mar 2026",
      readTime: "6 min read",
      title: "Practical keyboard ergonomics: building a command palette people actually use",
      tag: "UI Engineering",
      url: "https://example.com/writing/command-palette-ergonomics",
    },
  ],
};
