export const speakerNotes: string[] = [
  // 01 Cover
  "Welcome. This document is our Program Directory Site-Wide Strategy - the companion to our homepage audit. The program directory is where prospective-student intent meets institutional reality. It's the highest-intent surface on your site after the application itself, and for most schools it's the weakest. We'll walk through our audit of your current directory, our future-state recommendations, implementation patterns across CMSs, and the scope of work we'd recommend tackling together.",
  // 02 Why this matters
  "Before the audit, a quick frame on why this matters. Program directories disproportionately drive RFI, tour, and application conversions - but they also disproportionately fail users. Note that several of these metrics are illustrative benchmarks that should be validated with your analytics during discovery.",
  // 03 Journey disruption map
  "This is the journey map we use to structure every audit. Six stages - arrive, search, narrow, scan, open, act - and at each stage there's a predictable friction pattern and a predictable opportunity. The slides that follow are organized around these six moments.",
  // 04 Journey measurement layer
  "Here's the measurement layer for that journey. For each stage we map the student question, the common failure, the required support, the analytics event, and the success signal. This becomes the foundation for our measurement plan later in the deck.",
  // 05 Methodology & Evidence Labels
  "This is how we evaluated the directory. We use a connected ecosystem approach covering everything from entry points to governance. Every claim in this document is tagged with an evidence label so you know what's observed, what's benchmarked, and what's illustrative.",
  // 06 Executive Diagnosis
  "Executive summary. The directory works for students who already know what they want, but it doesn't support exploration, comparison, or mobile behavior well. The single most impactful fix is building a canonical program record that powers every surface.",
  // 07 Business Impact
  "This table connects each improvement to a user outcome, an institutional outcome, and a measurable signal. Use it to prioritize investment and to frame the business case for directory work.",
  // 08 Priority Matrix
  "Our recommendation priority matrix. Quick wins in the top-left, strategic fixes that require more planning, platform-dependent work that needs CMS assessment, and governance fixes that protect everything else. Each recommendation is scored against eight criteria.",
  // 09 Section 01 divider
  "(Section 1 intro.) Current state. Diagnostic views including the content checklist, annotated audit, maturity scorecard, SWOT, root cause analysis, and student intent model.",
  // 10 Essential checklist
  "Here's the content-strategist checklist we used to audit your directory. Green means executed well. Partially means present but underperforming. Red is missing. We'll spend the most time on the partials - that's where we see the fastest wins.",
  // 11 Annotated audit
  "This is your current directory, annotated. Each pin corresponds to a friction point we'll unpack in the taxonomy and SWOT on the next slides.",
  // 12 UX issues
  "Our pattern library across 140+ .edu audits - a taxonomy of where directories break. Red cards are patterns we observed at EAB University today.",
  // 13 SWOT
  "SWOT summary. The biggest headline is your search and filter experience - users have to know what they want before they arrive, which contradicts how prospective students actually shop. Note the reframed AI-mediated discovery threat and the structured data opportunity.",
  // 14 Maturity scorecard
  "A maturity scorecard using the 0-4 rubric in our appendix. Overall 1.5 of 4 - functional but inconsistent. The zeros and ones concentrate roughly 70% of the available lift, which is where we'll focus recommendations.",
  // 15 Why directories break
  "Why do program directories break? It's not usually a single weak template - it's fragmented ownership. This diagram shows how program data flows from catalog to CMS to directory to schema to analytics, and where the handoffs fail.",
  // 16 Student Intent Model
  "Not every student arrives knowing the program name. This intent model defines eight types of student behavior the directory must support - from known-program search to pure exploration to action-ready conversion.",
  // 17 Section 02 divider
  "(Section 2 intro.) Now we'll move from findings to recommendations. The goal of this section is to give you a clear picture of what 'good' looks like for your context - not a template, but a system.",
  // 18 Six principles
  "This is a principles-first view of a modern program directory. We'll translate each principle into a concrete module on the following slides. Note the updated principle 05 language around structured data and machine readability.",
  // 19 Program card anatomy
  "The program card is where the directory does most of its work. Eight fields, strict hierarchy - enough to choose, not so much that users have to read. Each pin is a deliberate design decision.",
  // 20 Graybox wireframe
  "The graybox mockup here is not a visual design - it's an information architecture proposal. Each block is labeled with its purpose and the user question it answers.",
  // 21 Program page blocks
  "Program page content blocks - what belongs on a well-structured program page.",
  // 22 Content model
  "One canonical program record powers every surface - card, page, schema, filters, analytics. We've added canonical URL, redirect, and review-due fields plus a controlled vocabulary card. Required, recommended, and partner-specific tiers tell us what has to land first.",
  // 23 Canonical URL Policy
  "A strong canonical URL policy ensures every program has one source of truth. This slide covers the nine rules and the recommended fields for managing canonical records. Without this, you'll have duplicate URLs across the directory, department pages, and search.",
  // 24 Case study
  "Case study: how a peer institution improved directory engagement after applying the same playbook. Note the disclosure - this is an illustrative case study based on common patterns, and the search impressions metric is sourced from Google Search Console.",
  // 25 Section 03 divider
  "(Section 3 intro.) Implementation varies widely across CMSs. This section gives your team and ours a shared vocabulary for what to build, and what's realistic in your environment.",
  // 26 CMS archetypes
  "CMS archetypes matrix with confidence levels and common blockers. We use this to calibrate recommendations against what your platform can actually support without a replatform.",
  // 27 CMS Handoff
  "The CMS handoff checklist - everything that needs to be defined before implementation begins. Content model, controlled vocabularies, component specs, URL rules, structured data mapping, analytics events, accessibility criteria, and governance workflow.",
  // 28 Structured data
  "Structured data as the machine-readability layer - not a guaranteed path to rich results, but a way to make program information interpretable by search engines, AI assistants, and internal systems. Paired with canonical URLs and BreadcrumbList markup.",
  // 29 SEO Requirements
  "Per-program SEO requirements across three areas: on-page elements, structured data graph entities, and crawl/index controls. Note the recommended title pattern.",
  // 30 Machine-Readability
  "Machine-readability goes beyond structured data. This checklist covers the ten requirements for a program page to be considered truly machine-readable - from crawlable facts to canonical URLs to content completeness.",
  // 31 Accessibility baseline
  "Accessibility baseline - non-negotiable, and often the cheapest wins. Note the corrected target-size language: WCAG 2.2 AA minimum is 24x24 CSS px, with 44x44 recommended for high-frequency touch targets.",
  // 32 Accessibility QA
  "The accessibility QA checklist converts the baseline into testable acceptance criteria. Eight tests, each with a method and expected result. Re-audit after every template change.",
  // 33 Measurement
  "Measurement plan with event taxonomy across discovery, engagement, and conversion. The KPI spotlight is CTA conversion rate - the percentage of program views that reach an action. The optimization loop slide expands on how to use these events.",
  // 34 Analytics & Optimization Loop
  "The seven-step optimization cycle: baseline, instrument, monitor, diagnose, improve, validate, govern. Plus the nine required KPIs that tell you whether the directory is working.",
  // 35 Governance RACI
  "Directories decay when no team owns them. This RACI plus the expanded six-state lifecycle and governance acceptance criteria are the minimum we'd want to see in place before any redesign ships.",
  // 36 Program Data Governance
  "The full program data governance model: six lifecycle states from draft to archived, governance acceptance criteria, and the recommended governance fields. This is the operational backbone that prevents future decay.",
  // 37 Implementation Sequencing
  "Six phases of implementation, each building on the previous one. Start with validation and baselining, then stabilize the data foundation, improve the directory UX, improve program pages, instrument and optimize, then govern and maintain.",
];
