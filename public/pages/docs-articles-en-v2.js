/* Sage Documentation Corpus v2 (English) - 1:1 slug parity with SAGE_DOCS_V2 */
window.SAGE_DOCS_EN_V2 = [
  /* 1. Getting Started */
  ["what-is-sage", "Getting Started", "What is Sage", "Product lineup, unified operations base, and usage boundaries.", [
    ["", "Sage is an AI operations collaboration system for cross-border e-commerce and global brands. State your goal in plain business language; one lead expert coordinates specialist roles, files, and tools under your authorization—surfacing evidence, progress, outputs, and pending approvals.", "Sage App, Sage Store, and Web Workbenches share one account, metric model, and permission layer. Buy once, use everywhere."],
    ["Product Lineup", {
      table: {
        headers: ["Product", "What It Is"],
        rows: [
          ["Sage App", "Mac desktop hub: tasks, 53 experts, local files, and calculators in one window."],
          ["Sage Store", "Capability catalog: pick workflows for the App, or call via API / MCP from other AIs."],
          ["Workbenches", "Web apps: VOC Insights, Ad Growth, Shopify Ops, Content Audit, Social & Creators, AIGC Video."]
        ]
      }
    }],
    ["Unified Data & Permission Base", {
      list: [
        "One metric model: revenue, refunds, inventory, in-transit stock, ad spend, and costs share one definition across marketplaces.",
        "Cross-surface entitlements: subscriptions and workflow access apply across Sage App, Sage Store, Workbenches, and API.",
        "Unified approval & receipts: every external write requires confirmation-card approval and logs real platform receipts."
      ]
    }],
    ["AI Experts vs. Human Seats", "The 53 AI experts (3 executive leads and 50 specialist roles) are built-in capability roles and do not count as human seats. Human seats are employee accounts that sign in. Role names and avatars never grant store or fund access automatically."],
    ["Usage Boundaries", "Sage provides analysis, proposals, and controlled collaboration—it does not replace business accountability. Reading public pages is not backend authorization; drafting changes is not repricing, publishing, purchasing, or moving funds."]
  ]],
  ["scope", "Getting Started", "Audience & Usage Boundaries", "Decide what fits Sage collaboration and define done clearly.", [
    ["Best-Fit Work", "Built for founders, channel leads, product researchers, supply/fulfillment teams, finance, and data owners handling cross-functional problems with clear SKUs/stores, constraints, and verifiable deliverables."],
    ["Actions Never Auto-Executed", "Unauthorized POs, live repricing, listing publishes, refunds, and payouts cannot run from chat alone. Tax, legal, compliance, and high-risk business decisions require human specialist sign-off."],
    ["Defining Done", "Confirm goal, store scope, time window, source files, and constraints before starting. Completion means inspectable deliverables, cited key claims, open issues flagged, and real receipts for external actions."]
  ]],
  ["standard-enterprise", "Getting Started", "Standard Product vs. Enterprise Services", "Separate standard features, workspace setup, and custom engineering.", [
    ["Standard Product", "All surfaces, 53 AI experts, playbook templates, artifact handoffs, and pre-write approvals form one shared framework. Changing brands or goals never requires rebuilding software."],
    ["Enterprise Configuration", "Metric definitions, SKU mappings, document versions, approval chains, and ERP/store connections vary by company. Evaluate standard configuration before commissioning custom governance or integration."],
    ["Commercial Boundaries", "Subscriptions, custom implementation, Sage Credits, and ongoing maintenance are scoped separately. Enterprise plans do not include unlimited custom work or private deployment by default; scope and acceptance live in the contract."]
  ]],
  ["sign-in", "Getting Started", "Sign Up & Sign In", "Verify your identity to enter a personal or enterprise billing account.", [
    ["Sign-In Methods", "Supports email and mobile verification codes. Password and third-party sign-in (such as Google) appear on the login page according to live availability. Disabled channels never send codes or trigger charges."],
    ["Identity & Billing Accounts", "One user can hold a personal account and join an enterprise account. Subscriptions, orders, and Sage Credits belong strictly to the active billing account and never merge automatically."],
    ["Security Tips", "Never paste verification codes, passwords, full card numbers, or store API keys into public forms or chats. Switching billing accounts or signing out clears sensitive records from view."]
  ]],
  ["first-experience", "Getting Started", "First Free Trial", "Choose VOC Insights or Shopify Store Audit. No credit card required.", [
    ["Trial Scope", "Each user gets one free trial—choose either VOC Insights (brand or category) or Shopify Store Audit (public store URL). No payment method required and no automatic conversion to paid."],
    ["Lock-In & Recovery", "Once input validation passes and the run starts, the target and scenario lock. If you close the tab or lose connectivity, Sage resumes the original job without double-counting. Only a completed, viewable report consumes your trial."],
    ["Public Audit Boundary", "Audits built from public product pages and reviews label sample scope and time window honestly. They never fabricate live orders, conversion rates, ad spend, or backend inventory."]
  ]],
  ["submit-task", "Getting Started", "Submitting Tasks & Pre-Start Cards", "Confirm scope, owners, and estimated Credits before parallel execution.", [
    ["Preparing Task Inputs", "State your goal, store/SKU scope, time window, source files, and hard constraints (such as margin floors or lead times). Missing facts are flagged as pending clarification, never assumed zero."],
    ["Pre-Start Confirmation Card", "For standard and complex tasks, the lead expert prepares a card with 1-3 clarifying questions (each supports 'Let Sage decide'), an editable brief, 3-7 acceptance checks, steps, assigned experts, and estimated Sage Credits. Launch, edit, or cancel. Simple tasks skip the card."],
    ["Execution & Orchestration", "Only the lead expert posts updates in the main thread to avoid noisy group-chat spam. Open the orchestration view to inspect each step's owner, skill, inputs, and parallel duration. Pause, redo, or reassign any step anytime."],
    ["Acceptance & Versioning", "Deliverables map line-by-line to acceptance checks with citations. Rejections include a reason so only that part is reworked. Every revision creates a version with diffing and rollback."]
  ]],

  /* 2. Desktop & Connectors */
  ["desktop-install", "Desktop & Connectors", "Desktop Install & Notarization Check", "Install Sage App on Apple Silicon macOS and verify integrity.", [
    ["System Requirements", "Current release is Sage 0.3.0 for macOS 13+ on Apple Silicon (425 MB installer). Intel Macs and Windows are not supported yet."],
    ["Apple Notarization", "The installer is Apple-notarized. If macOS displays a Gatekeeper prompt, open System Settings > Privacy & Security and click Open Anyway."],
    ["SHA-256 Verification", "After downloading Sage-0.3.0-arm64.dmg, run a SHA-256 check in Terminal and match it digit-for-digit against the digest on the download page (f00df929...4e9e98) to verify integrity."]
  ]],
  ["readonly-connectors", "Desktop & Connectors", "Read-Only Platform Connectors", "Enable read-only access and align metrics before considering write access.", [
    ["State vs. Authorization", "Sage strictly separates four connector states: Installed, Connected, Authorized, and Enabled. Completing OAuth or key setup never lets AI write back to live stores automatically."],
    ["Read-Only by Default", "Initial store (Amazon, Shopify, TikTok Shop), ad, and ERP/WMS connectors use official OAuth 2.0 read-only scopes (Amazon SP-API and Ads API follow least-privilege and zero buyer PII). No store passwords are saved—only order rollups, inventory, reviews, ad spend, and settlements are read."],
    ["Revoke Anytime", "Revoke any connector in Settings > Security & Connections. Sage stops new reads and actions immediately without deleting historical business data on the external platform."]
  ]],
  ["inbox-triage", "Desktop & Connectors", "Inbox Triage & Draft Routing", "Aggregate channel messages into triaged items with draft-only replies.", [
    ["Supported Sources", "Connect business email, Amazon buyer messages, and store notices via separate connectors. Each source is authorized independently and starts with read-only sync and rule routing."],
    ["Two-Layer Filtering", "The inbox filters noise using workspace rules, then routes actionable items to Needs My Decision. Actions in either inbox or task detail sync in real time with a single notification."],
    ["Drafts First", "External emails and buyer replies default to cited review drafts. Nothing is sent or copied out until you confirm."]
  ]],
  ["source-traceability", "Desktop & Connectors", "Local Files & Source Citations", "Link every conclusion to source files, timestamps, and counter-evidence.", [
    ["Supported File Types", "Import CSV/Excel ledgers, PDF compliance docs, meeting notes, and product specs into personal or workspace knowledge bases. Files become citable after indexing, locked to the referenced version."],
    ["Evidence & Counter-Evidence", "Reports pair supporting facts, verbatim quotes, and contradicting signals side by side. Third-party public estimates stay clearly separated from internal actuals."],
    ["Explicit Missing Fields", "Insufficient data or blank fields are labeled Pending Input—never silently filled with averages or guesses."]
  ]],

  /* 3. AI Experts & Org */
  ["employees", "AI Experts & Org", "53 AI Experts & Eight Domains", "3 executive leads and 50 specialists staffed per task, zero human seats.", [
    ["Org Structure", "Sage includes 3 executive roles (CEO for direction and resource orchestration, CGO for market and growth strategy, CGOv for collaboration and accountability governance) plus 50 specialist roles—53 total. Sage Assistant leads fallback tasks when no single specialist fits."],
    ["Eight Specialist Domains", {
      list: [
        "Strategy & Org: goal orchestration, workflow design, business analysis, and internal audit.",
        "Product & Innovation: VOC research, opportunity sizing, product definition, and R&D validation.",
        "Supply & Fulfillment: demand planning, sourcing cost, production delivery, freight, and warehousing.",
        "Channel Ops: Amazon, Shopify, TikTok Shop, new-market launches, and localization.",
        "Brand & Growth: content strategy, paid media, creator partnerships, and brand share of voice.",
        "Service & Experience: pre-sales conversion, support, customer journey, and retention.",
        "Finance & Compliance: margin definitions, cash flow, tax compliance, and legal risk.",
        "Data & AI Ops: data governance, metric dictionaries, integrations, and evaluation."
      ]
    }],
    ["On-Demand Teams & Custom Experts", "Never summon everyone at once. Simple jobs use one role; complex jobs form a 3-5 expert squad. Build custom experts in five steps: identity & scope, collaboration style, skills, tools & connectors, and knowledge."]
  ]],
  ["checks-and-balances", "AI Experts & Org", "Separation of Duties & Cross-Review", "Separate leading, contributing, and reviewing—no self-approval.", [
    ["Single Point of Contact", "Every task has exactly one lead expert who decomposes work, invites collaborators, and reports directly to you—eliminating noisy multi-bot chat threads."],
    ["Independent Cross-Review", "Calculations, compliance, risk audits, and major ad changes trigger independent reviewers (e.g., GMV Settlement & Reconciliation, Product Compliance & Privacy, Internal Audit). Proposers cannot approve their own work."],
    ["Preserving Dissent", "When growth conflicts with inventory, margin, or compliance limits, reviewers record objections and risk boundaries for human decision rather than masking risk with a majority vote."]
  ]],
  ["methods", "AI Experts & Org", "Agent, Skills & MCP Roles", "Keep methods versioned and decouple connectors from permissions.", [
    ["Agent Responsibilities", "Agents combine context, methods, and tools to analyze and draft. Dollar math, permission checks, budget caps, and idempotency guards run in deterministic rules—never left to model discretion."],
    ["Versioned Skills", "Reusable steps, prerequisites, and acceptance checks are packaged as Skills. Running tasks keep their starting version; new runs adopt updates. If an update needs new connectors or scopes, you confirm first."],
    ["Standardized MCP & API", "MCP standardizes data/tool protocols alongside REST APIs. A connected channel only signals readiness; data scopes and write actions still require confirmation cards."]
  ]],
  ["handoff", "AI Experts & Org", "Artifact Versions, Handoffs & Playbooks", "Deliver versioned artifacts and turn proven runs into reusable workflows.", [
    ["Stage Handoff Standard", "Every cross-role handoff includes objective, scope, source versions, completed artifacts, open questions, and receiving acceptance checks—never raw chat dumps."],
    ["Artifact Versioning", "Docs, sheets, images, and pages are saved with version history, diffing, and one-click rollback. Preview, external share, publish, and write-back remain separate and individually confirmed."],
    ["Playbooks & Automations", "Save validated workflows as playbooks or scheduled automations. Automations are created manually without pre-checked external write rights; initial runs execute locally and honestly mark missed runs when offline."]
  ]],

  /* 4. Security & Approvals */
  ["approval", "Security & Approvals", "Pre-Write Confirmation & 3-Tier Scopes", "Permission to analyze is never permission to execute live writes.", [
    ["Confirmation Card Elements", "Any sensitive external write (repricing, budget edits, listings, POs, or outbound messages) pauses with a card showing requester, target, action, impact scope, estimated cost, and expiration."],
    ["Three Authorization Tiers", {
      table: {
        headers: ["Scope Tier", "Effective Range", "External Write Limit"],
        rows: [
          ["This action only (default)", "Single action listed on the current card.", "All confirmed actions allowed"],
          ["Always in this task", "Same connector and read/write type inside this task.", "Gated by task risk level"],
          ["Always in this workspace", "Reused across tasks for the same connector.", "Prohibited for external writes"]
        ]
      }
    }],
    ["Revocation & Reconciliation", "All grants live under Settings > Security, isolated per workspace and revocable anytime. New actions stop immediately; unknown in-flight requests check existing receipts before retrying to avoid duplicate orders or repricing."]
  ]],
  ["data-access", "Security & Approvals", "Data Sources & Access Scope", "Strictly layer public signals, internal records, and business writes.", [
    ["Least-Privilege Reads", "Collaborating experts only receive context needed for their current step—never unrestricted access to all company data."],
    ["Source & Freshness Labels", "Every key claim cites source, observation date, and target entity. Public observations stay separate from backend actuals. Expired or revoked sources trigger a pause alert."],
    ["14-Day Outcome Check", "Approved actions log real platform receipts and support a 14-day review window comparing actual sales, returns, and net contribution."]
  ]],
  ["data-handling", "Security & Approvals", "Data Handling, Zero Training & Memory", "Onshore compliant storage with customer data never used for training.", [
    ["Storage & Zero Training", "Personal and business data collected in mainland China is stored in Tencent Cloud Shanghai. Model providers are prohibited from training on your submissions, and Sage never trains on your task content either."],
    ["Personal vs. Workspace Rules", "After tasks, Sage may propose preferences (name, markets, analysis style) with source tags, editable or deletable, plus a Do Not Remember toggle per chat. Personal memory stays private; org-wide conventions belong in workspace rules."],
    ["Inquiry Retention", "Demo or consultation form details are used solely for follow-up and deleted within 90 days of completion. See the Sage Privacy Policy."]
  ]],

  /* 5. Playbooks & Store */
  ["scenes", "Playbooks & Store", "Ten Business Playbooks Overview", "Pick an entry point by business problem, not headcount.", [
    ["Ten Core Playbooks", {
      list: [
        "Store Growth & Promos: align channel, ads, pricing, and stock to clear growth bottlenecks.",
        "New Products & Upgrades: convert demand signals into falsifiable product specs.",
        "Restock, Sourcing & Fulfillment: model stock cover, lead times, freight, and cash constraints.",
        "New Market Entry & Listings: verify compliance, labels, and multilingual launch packs.",
        "Support, Returns & Quality Events: bound affected batches, containment, and recovery criteria.",
        "Business Review & Finance: reconcile real settlements and codify winning rules.",
        "Brand Building: align brand assets, messaging, and share-of-voice tracking.",
        "Content & Social: coordinate production and reviews across content and social channels.",
        "Retention & Membership: pinpoint drop-offs across pre-sales, service, and repeat purchases.",
        "Export Readiness & Policy: check target-market policies and entry requirements."
      ],
      ordered: true
    }],
    ["VOC Insights", "A cross-playbook demand-research capability extracting pain points and counter-evidence from public reviews, return tickets, and social chatter—available as a standalone free trial."]
  ]],
  ["gmv-growth", "Playbooks & Store", "Existing GMV Growth", "Align ads, pricing, and stock limits to prevent unprofitable stockouts.", [
    ["Input Evidence", "Confirm store, SKU, and review window; align sales, refunds, ad ROI, pricing, and sellable stock definitions."],
    ["Joint Contribution Math", "Using Amazon Settlement net payouts, weigh ad scaling, discounts, return drag, dim-weight freight, and restock timing in one window for dynamic unit contribution—not isolated ROAS."],
    ["Deliverable", "A joint action pack with counter-evidence and fallbacks. Budget and price edits require confirmation-card approval."]
  ]],
  ["new-product", "Playbooks & Store", "New Product Evidence to Validation", "Turn buzz signals into falsifiable specs and sample test plans.", [
    ["Evidence Prep", "Define market, persona, and category rules; gather demand signals, competitors, supply feasibility, and compliance requirements."],
    ["Layered Judgment", "Separate proven demand, assumptions, and counter-evidence. Set sample-test budgets and go/no-go thresholds."],
    ["Deliverable", "An evidence pack, product definition, and validation plan—never treating review volume as guaranteed willingness to pay."]
  ]],
  ["supply-delivery", "Playbooks & Store", "Supply, Restock & Fulfillment", "Model forecasts, in-transit stock, lead times, and cash in one plan.", [
    ["Stock Definitions", "Separate sellable on-hand, reserved, in-transit, and ETA warehouse stock to prevent double counting or missed stockout windows."],
    ["Scenario Comparison", "Compare air-expedite, ad-throttle, and baseline plans on 14-day net contribution, stockout risk, freight cost, and cash impact."],
    ["Receipt Loop", "Approving a plan does not issue a PO. Track placement, shipment, port arrival, and check-in receipts step by step."]
  ]],
  ["market-entry", "Playbooks & Store", "New Markets & Compliant Listings", "Verify market opportunity and product compliance separately.", [
    ["Entry Gates", "Identify target countries, platforms, and category certifications—checking labels, EU GPSR representative and safety warnings, EPR UIN numbers and weight filings, taxes, and local fulfillment."],
    ["Launch Pack", "Produce localized copy, image specs, and product fact sheets, flagging missing items as Pending Input."],
    ["Draft Review", "Generate listing drafts for compliance sign-off first; submit to platforms only after authorization."]
  ]],
  ["customer-journey", "Playbooks & Store", "Customer Journey & Retention", "Find pre-sales, service, and retention gaps and track fixes.", [
    ["Evidence Review", "Combine support tickets, return codes, verbatim reviews, and repeat intervals—separating sentiment from purchasing behavior."],
    ["Root-Cause Mapping", "Break down packaging, manual, quality, logistics, or listing expectation gaps and prioritize measurable fixes."],
    ["Execution Bounds", "Outreach, credits, and loyalty rule changes require separate approval and are tracked via subsequent return rates and CSAT."]
  ]],
  ["data-tools", "Playbooks & Store", "Data Products & Internal Tools", "Lock metric definitions and decisions before building dashboards.", [
    ["Scoping", "Start from real decisions to define metric formulas, primary-key mappings, refresh cadence, and alert thresholds."],
    ["Rules vs. Models", "Dollar math and access controls run in deterministic scripts; models handle structured attribution and commentary."],
    ["Acceptance", "Ship only after historical reconciliation, unauthorized-access tests, and failure-recovery checks pass."]
  ]],
  ["major-events", "Playbooks & Store", "Quality & Account Major Events", "Contain blast radius first, then mitigate and review under control.", [
    ["Fact Scoping", "Log affected batches, marketplaces, timelines, and original platform notices—never extrapolate global status from one complaint."],
    ["Controlled Response", "Coordinate quality, channel, legal, and audit leads on containment and appeals. High-risk takedowns or fund holds require human sign-off."],
    ["Recovery Verification", "Confirm listing buyability, account health score, and reserve releases separately with a complete audit trail."]
  ]],
  ["business-review", "Playbooks & Store", "Business Review & Rule Updates", "Calibrate methods against real payouts and fulfillment, not plans.", [
    ["Baseline Alignment", "Anchor reviews on platform Settlement payouts, unifying date windows, FX rates, refund attribution, dim-weight freight allocation, and payout cycles."],
    ["Variance Breakdown", "Separate market shifts, execution variance, method gaps, and missing data into next-cycle reallocation options."],
    ["Rule Codification", "Verified learnings update workspace rules or playbooks only after review—never altering permissions automatically."]
  ]],
  ["voc", "Playbooks & Store", "VOC Insights", "Extract structured demand hypotheses and upgrade ideas from reviews.", [
    ["Evidence Gathering", "Collect lawfully accessible reviews and feedback for a brand, category, or ASIN, tagging sample size and date."],
    ["Pro & Con Pairing", "Summarize top pain points, use cases, existing workarounds, and contradicting signals to avoid bias."],
    ["Action Handoff", "Output testable product-improvement proposals linked to return costs and redesign boundaries."]
  ]],
  ["shopify", "Playbooks & Store", "Shopify Store Audit", "Separate public UX reviews from authorized backend analytics.", [
    ["Public Audit", "Submit a public Shopify URL to evaluate navigation, product-page trust signals, and pre-checkout friction."],
    ["Backend Analytics", "Linking orders, abandoned carts, margins, and ad conversion requires a separate read-only connector."],
    ["Theme Execution", "Theme edits and page publishes produce previews or drafts first, going live only after confirmation."]
  ]],
  ["sage-store-api", "Playbooks & Store", "Store Capabilities via API & MCP", "Endpoint, five core tools, and quote-before-run billing.", [
    ["Connection", "MCP endpoint: https://store.sagegogo.com/mcp/v1. Connect with an API Key or device auth from Claude, Cursor, or your own agent—no Sage App install needed. Manage and rotate API Keys in the Store console tied to your billing account."],
    ["Five Core Tools", {
      list: [
        "sage_search: discover capabilities.",
        "sage_describe: inspect inputs and outputs.",
        "sage_upload: upload files.",
        "sage_quote: get a price quote first.",
        "sage_run: execute after your confirmation."
      ],
      ordered: true
    }],
    ["Quote Before Run", "sage_quote returns the exact cost before execution. Unreadable files or insufficient samples release automatically at zero charge; retries of the same run never double-bill. App and Store share one Credits balance."]
  ]],

  /* 6. Enterprise Governance */
  ["account-security", "Enterprise Governance", "Account Security & Sessions", "Isolate personal login identity from enterprise org permissions.", [
    ["Verification", "Emails and mobile numbers verify control independently; accounts never auto-merge on similar prefixes."],
    ["Sessions & Devices", "View active devices and sign out other sessions in Profile. Admin actions and permission changes log actor and timestamp."],
    ["Incident Response", "For suspicious sign-ins or unauthorized activity, revoke active sessions and API keys immediately and email support or privacy@sagegogo.com."]
  ]],
  ["members", "Enterprise Governance", "Member Roles, Isolation & Human Seats", "Keep file editing strictly separate from external write authority.", [
    ["Workspace Isolation", "Enterprise workspaces are visible only to creators by default; members require explicit invites. Personal files never auto-share into enterprise spaces."],
    ["Roles & Permissions", "Access is scoped per workspace and never inherited across workspaces. Edit rights do not imply external execution rights—writes require confirmation cards."],
    ["Human Seats", "Teams starts at 3 seats; Enterprise starts at 10 seats. Private deployment is scoped to org size and infrastructure. Shared org Credits cover authorized members without touching personal balances."]
  ]],
  ["workspace-rules", "Enterprise Governance", "Workspace Rules & Knowledge Center", "Manage enterprise redlines and versioned knowledge centrally.", [
    ["Versioned Workspace Rules", "Configure up to 30 rules (e.g., German copy requires native review; margin under 25% blocks price-cut advice). Admins edit, members read, every change versions. Conflicting instructions pause and alert you."],
    ["Knowledge Base & Graph", "Three-tier library (personal/workspace/enterprise) with locked citation versions. Initial knowledge graph offers read-only views tagging AI-inferred links separately from human-verified facts."],
    ["Quotas & Audit Logs", "Admins inspect per-member Credits usage, task status, and extension allowlists (never private task contents) alongside workspace action logs."]
  ]],
  ["administrators", "Enterprise Governance", "Admin & Finance Separation", "Org administration does not equal internal finance reconciliation.", [
    ["Enterprise Admins", "Manage subscriptions, member invites, roles, and extension allowlists. Only the enterprise creator can grant or revoke admin status."],
    ["Offboarding", "Removing a member revokes workspace access immediately. Work artifacts and knowledge created inside the workspace remain owned by the enterprise."],
    ["Finance Audit Separation", "Wire verification, invoicing, and exception refunds follow dedicated finance workflows with full trails—never manual balance overrides."]
  ]],
  ["integration-delivery", "Enterprise Governance", "Integration & Custom Implementation", "Keep existing stores and ERPs—start read-only, expand control gradually.", [
    ["Self-Serve vs. Guided Setup", "Self-serve fits teams adopting core playbooks with standard connectors. Custom implementation serves multi-brand, multi-system orgs with complex approvals, supported by Sage engineers for alignment and acceptance."],
    ["Implementation Phases", {
      list: [
        "Discovery: map target workflows, metric gaps, and success criteria.",
        "Data Prep: connect read-only APIs, map master data, and build a masked sandbox.",
        "Co-Design: configure workspace rules, approvals, and cross-review roles.",
        "Controlled Pilot: validate stability via shadow runs and historical backtests.",
        "Joint Acceptance: verify task closure, blocked unauthorized writes, instant revocation, and idempotency.",
        "Go-Live: hand off runbooks, add seats, and run periodic reviews."
      ],
      ordered: true
    }]
  ]],
  ["deploy-rollout", "Enterprise Governance", "Deployment Modes & Phased Autonomy", "Three deployment modes; four earned stages of execution authority.", [
    ["Three Deployment Modes", {
      table: {
        headers: ["Mode", "Where Data Lives", "Best For"],
        rows: [
          ["Local", "On your Mac", "Individuals and small teams getting started"],
          ["Hosted", "Managed workspace, Tencent Cloud Shanghai", "Most teams wanting turnkey setup"],
          ["Private", "Your own servers", "Groups with strict data-residency mandates"]
        ]
      }
    }],
    ["Four-Stage Authority Rollout", {
      list: [
        "Weeks 1-2 Read-Only: Sage reads data and gives recommendations with zero writes.",
        "Weeks 3-4 Shadow Mode: compare Sage proposals side by side against team execution.",
        "Month 2 Per-Action Approval: each external write executes once per confirmation card.",
        "Month 3+ Scoped Autonomy: auto-execute within approved targets and caps; pause above limits."
      ],
      ordered: true
    }]
  ]],

  /* 7. Plans & Credits */
  ["plans", "Plans & Credits", "Plans & Billing Cycles", "Flat CNY pricing, 1 Credit = CNY 1.00, prepaid with zero auto-renewal.", [
    ["Individual Plans (10% Off Annual)", {
      table: {
        headers: ["Plan", "Monthly", "Annual", "Monthly Credits"],
        rows: [
          ["Trial", "CNY 0", "-", "10 one-time"],
          ["Pro", "CNY 199", "CNY 2,148 (179/mo)", "120"],
          ["Pro+", "CNY 499", "CNY 5,388 (449/mo)", "320"],
          ["Ultra", "CNY 1,990", "CNY 21,480 (1,790/mo)", "1,300"]
        ]
      }
    }],
    ["Enterprise & Private (12 Mo for 10)", "Teams: CNY 599/seat/mo (3-seat min; annual CNY 5,988/seat, eq. 499/mo) with 200 Credits/seat/mo. Enterprise: CNY 1,190/seat/mo (10-seat min; annual CNY 11,880/seat, eq. 990/mo) with a 400 Credits/seat/mo org pool. Private deployment is custom-scoped via the Enterprise page."],
    ["Cross-Surface Access & Currency", "Full Sage App plans include 100% of official Sage Store capabilities. Modular Store purchases run in free Sage App or via API/MCP with zero double-charging when upgrading. Tax-inclusive CNY billed by Shenzhen Zhongmiao Zhimen Tech Co., Ltd."]
  ]],
  ["credits", "Plans & Credits", "Credits Usage, Expiry & Top-Ups", "1 Credit = CNY 1.00. Monthly grants reset; top-ups from CNY 30 last 1 month.", [
    ["Validity & Deduction Order", "Plan Credits grant monthly and expire at month-end without rollover. Top-ups start at CNY 30 with no monthly fee and last 1 calendar month from payment. Earliest-expiring Credits deduct first."],
    ["Reference Pricing (1 Credit = CNY 1.00)", {
      table: {
        headers: ["Capability", "Rate", "Notes"],
        rows: [
          ["Content compliance audit", "1 Credit / image", "First 5 images free"],
          ["External data fetch", "0.1 Credit / item", "Valid items only"],
          ["Shopify preflight & draft", "5 Credits / SKU", "84 rule checks included"],
          ["VOC / Ad diagnostic", "15 / 20 / 25 Credits", "NPS / sentiment & ads / opportunity"]
        ]
      }
    }],
    ["Zero-Credit Actions", "All four desktop calculators (margin, freight, compliance, tiered quote), local knowledge search, and file diffs run locally at zero Credits. Analyses failing quality checks or with fewer than 30 reviews auto-release free."]
  ]],
  ["auto-top-up", "Plans & Credits", "Low Balance & Shared Org Pools", "Tasks pause cleanly at zero Credits—never overdraft or auto-charge.", [
    ["When Balance Runs Low", "Tasks pause automatically with no auto-charge and no overdraft. Top up and resume manually; duplicate callbacks never double-deduct."],
    ["Enterprise Pools", "Teams includes 200 Credits/seat/mo plus optional shared add-on pools. Enterprise and Private plans draw from a company-wide pool—never personal staff balances."]
  ]],
  ["upgrade", "Plans & Credits", "Plan Changes & Renewals", "No auto-renewal—manually renew or switch tiers each term.", [
    ["Renewal", "Buy one monthly or annual term at a time with zero automatic charges. Manually renew the same tier to continue."],
    ["Tier Changes", "Select your new tier at your next purchase. Current paid benefits remain active through term end."]
  ]],
  ["renewal", "Plans & Credits", "Expiration & Renewal", "Zero auto-renewal and no recurring payment mandates to cancel.", [
    ["No Auto-Renewal", "Every plan is prepaid per term. Nothing charges automatically at expiration, and no mandate needs canceling."],
    ["After Expiration", "Monthly plan Credits expire at month-end. Unused top-up packs remain valid through their own 1-calendar-month window."]
  ]],
  ["refunds", "Plans & Credits", "Refund Policy", "Full refund in 24h if unused; unused annual months and top-ups prorated.", [
    ["Subscription Refunds", "Full refund within 24 hours of payment if unused. Annual plans refund remaining unstarted full months."],
    ["Top-Up Refunds", "Unused top-up packs refund pro rata back to the original payment method after support and finance review. Invoiced, contract, or exception orders require manual finance review."]
  ]],
  ["orders-invoices", "Plans & Credits", "Orders, Invoices & Corporate POs", "Track payment, provisioning, and invoicing statuses separately.", [
    ["Order Checks", "Check the original order when payment is pending—never pay twice. Paid orders awaiting entitlement activation are provisioning checks, not failures."],
    ["Invoicing", "Invoiced at exact paid amount. Request from any paid order with entity title, tax ID, and delivery email; sent by email after review."],
    ["Corporate Transfers", "Used for contract purchases. Finance verifies bank receipt, sender name, reference, and contract before activating."]
  ]],
  ["payment-methods", "Plans & Credits", "Payment Methods", "Alipay and WeChat Pay online; bank transfer for enterprise contracts.", [
    ["Online Checkout", "Online payments via Alipay and WeChat Pay are launching soon. Leave your contact on checkout to be notified on launch day."],
    ["Corporate Transfer", "Enterprise contract customers pay via bank transfer, invoiced per contract and actual receipt."]
  ]],
  ["troubleshooting", "Plans & Credits", "Troubleshooting & Task States", "Check task and order state first to prevent duplicate actions.", [
    ["Reading Task States", "States include Queued, Running, Needs Input, Paused, Failed, Stopped, and Completed. Unknown external actions show Verifying and never auto-retry to prevent duplicate writes."],
    ["Balance Ready but Cannot Start", "Verify your active billing account (personal vs. enterprise), Credit expiry window, reserved task holds, refund freezes, and seat permissions."],
    ["Contact & Privacy", "Book enterprise scoping via the Enterprise page. Email privacy@sagegogo.com for data access, correction, or deletion requests."]
  ]]
];
