import type { Approval } from "@/lib/flags";
import { AB_OWNER_SINCE, INVESTIGATION_COUNT, MONITOR_VERSIONS } from "./stats";

export type WorkItem = {
  slug: string;
  n: string;
  kicker: string;
  category: string;
  title: string;
  problem: string;
  outcome: string;
  did: string;
  approach?: string;
  tools: string[];
  context: string;
  /** What state the work is in, so shipped work and ongoing practice read differently. */
  status: string;
  /** Key facts shown as a strip at the top of the case study. Only approved, non-confidential facts. */
  highlights: { value: string; label: string }[];
  /** Shown open in the main list; everything else sits in the compact "more work" list. */
  featured?: boolean;
  approval: Approval;
};

export const workIntro = {
  eyebrow: "03 / WORK",
  before: "Problems I",
  accent: "solved.",
  intro:
    "Newest first. Real cases, anonymised: no partner names, no revenue figures, rounded rates. Tap a card for the short version, open it for the full story.",
};

// Newest first. Media.net work, then RP Tech.
export const work: WorkItem[] = [
  {
    slug: "leadgen-mission-control",
    n: "01",
    kicker: "MONITORING PRODUCT",
    category: "LEAD GEN",
    title: "One page that says what’s off today, and why",
    problem:
      "Health checks were spread across dashboards, Slack alerts and console history. Finding out why a number moved meant opening five tools and asking around.",
    outcome:
      "A single page, shared with the team: ranked issues with the cause first, alerts re-checked live, every config change with who and when, and a weekend watch.",
    did: "Built it from scratch and kept shipping: today view, alerts, config changes, experiments and weekend watch, each reading live data with the viewer’s own access.",
    approach:
      "Started from the question people actually ask (“what broke, and do I need to do anything?”) and put the answer first, with the checks that support it underneath.",
    tools: ["SQL", "Redshift", "Tableau", "JavaScript", "AI"],
    context: "Media.net · Customer acquisition · 2026 — now",
    status: `Live · shared with the team · ${MONITOR_VERSIONS} versions shipped`,
    highlights: [
      { value: MONITOR_VERSIONS, label: "versions shipped" },
      { value: "5", label: "views: today, alerts, changes, experiments, weekends" },
      { value: "Cause first", label: "then the evidence behind it" },
    ],
    featured: true,
    approval: "approved",
  },
  {
    slug: "postback-false-alarm",
    n: "02",
    kicker: "ROOT CAUSE",
    category: "TRACKING",
    title: "The scary number was counting the wrong thing",
    problem:
      "A conversion-tracking failure rate on the hourly monitor climbed past 5% over a holiday week. It looked like a tracking break losing attribution every hour.",
    outcome:
      "The real failure rate was about 0.4%. Most “failures” came from conversions that can never carry a tracking id, and revenue was booked either way.",
    did: "Broke the failures down by type, by whether a tracking id was present, by offer and by how the offer was served, then removed the cases that are expected to fail.",
    approach:
      "My first pass named the wrong cause. My lead pointed out one group of offers never goes through that tracker, which turned most “causes” into expected behaviour. I re-ran everything and corrected the message.",
    tools: ["SQL", "Redshift", "Event data"],
    context: "Media.net · Customer acquisition · Nov — Dec 2026",
    status: "Completed · metric redefinition proposed",
    highlights: [
      { value: "~5%", label: "raw failure rate on the monitor" },
      { value: "~0.4%", label: "real rate, expected failures removed" },
      { value: "0", label: "revenue lost: booked either way" },
    ],
    featured: true,
    approval: "approved",
  },
  {
    slug: "running-ab-tests",
    n: "03",
    kicker: "EXPERIMENTATION",
    category: "A/B TESTS",
    title: "Running the A/B tests, end to end",
    problem:
      "Dozens of old tests still showed as “active” years after their end date, and small arms are easy to call on noise. Reading a test off one dashboard number wasn’t enough.",
    outcome:
      "A test is only live when it is on, inside its dates and has two arms running. A call needs a strong signal and enough sessions in every arm, checked on profit per session as well as conversion.",
    did: `Own A/B testing since ${AB_OWNER_SINCE}: set up tests in the console with my lead, monitor them, and read them out. Built a monitor that shows each test’s arms against control.`,
    tools: ["SQL", "Tableau", "Statistics", "Console"],
    context: `Media.net · Experimentation · ${AB_OWNER_SINCE} — now`,
    status: "Ongoing · I own setup, monitoring and readouts",
    highlights: [
      { value: "|z| ≥ 3", label: "before calling a winner" },
      { value: "3,000+", label: "sessions per arm, minimum" },
      { value: "Profit", label: "per session, not just conversion" },
    ],
    featured: true,
    approval: "approved",
  },
  {
    slug: "funnel-drop-mix",
    n: "04",
    kicker: "PRODUCT ANALYTICS",
    category: "FUNNEL",
    title: "Not broken, just a different crowd",
    problem:
      "Email sign-ups per landing on one site fell from about 59% to about 47% in a day. The first instinct was a broken page or form.",
    outcome:
      "Nothing was broken. One campaign sent nearly three times its usual traffic and converted at about 29%, and the best-converting campaigns had paused.",
    did: "Ran two checks before calling anything broken: does the drop only follow an earlier step’s drop, and how much of it does each campaign’s usual rate on today’s volumes explain?",
    approach: "If the usual rates on today’s mix explain most of the gap, it’s the traffic, not the product.",
    tools: ["SQL", "Redshift", "Funnel analysis"],
    context: "Media.net · Customer acquisition · Dec 2026",
    status: "Completed · both checks now built into the monitor",
    highlights: [
      { value: "~59% → ~47%", label: "sign-ups per landing" },
      { value: "~2.8×", label: "one campaign’s usual volume" },
      { value: "2", label: "checks before saying “broken”" },
    ],
    featured: true,
    approval: "approved",
  },
  {
    slug: "survey-questions-drop",
    n: "05",
    kicker: "ROOT CAUSE",
    category: "SURVEY",
    title: "Where did 19% of the survey questions go?",
    problem:
      "Questions shown per survey visit fell 19% in a week. Suspects: one big vertical, the traffic mix, users skipping, or a new time-of-day filter.",
    outcome:
      "All four suspects ruled out with data. The questions left because offers had been switched off or edited, so fewer offers were picked and fewer question groups built.",
    did: "Followed the survey build step by step (offers available, selected, filtered, question groups, questions) and matched the offers that disappeared to their console history.",
    tools: ["SQL", "Redshift", "Event data", "Change history"],
    context: "Media.net · Customer acquisition · Dec 2026",
    status: "Completed · one offer still unexplained, flagged as open",
    highlights: [
      { value: "−19%", label: "questions per survey visit" },
      { value: "4", label: "suspects ruled out" },
      { value: "1", label: "root cause: offers removed" },
    ],
    approval: "approved",
  },
  {
    slug: "production-alerts",
    n: "06",
    kicker: "ALERTING",
    category: "AUTOMATION",
    title: "Alerts that fire when something is actually wrong",
    problem:
      "Some alerts fired every morning on data that hadn’t settled yet, and one rate could go above 100%. People learn to ignore alerts like that.",
    outcome:
      "Fewer, truer alerts in production. One redefinition cut a week of alerts from 39 to 5; a new advertiser alert posts only new falls, never the same one twice.",
    did: "Moved a daily alert to after the data settles, rebuilt a broken rate so it measures attempts, and wrote a new 6-hourly alert with a 4-week same-weekday baseline.",
    approach: "Replay every rule change over past weeks before shipping, and count how many alerts it would have sent.",
    tools: ["Python", "SQL", "Airflow", "Slack"],
    context: "Media.net · Alerts in production · Nov — Dec 2026",
    status: "Two alerts live · one in review",
    highlights: [
      { value: "39 → 5", label: "alerts in a replayed week" },
      { value: "4 weeks", label: "same-weekday baseline" },
      { value: "Every 6 h", label: "advertiser check" },
    ],
    approval: "approved",
  },
  {
    slug: "visitor-lifetime-cohorts",
    n: "07",
    kicker: "USER ANALYTICS",
    category: "COHORTS",
    title: "Who comes back, and through which door",
    problem:
      "Everything was measured per visit. Nobody could say how a person behaves across visits, or what kind of traffic each source really sends.",
    outcome:
      "A person-level view: nearly half of people come back within two months, and most come back through a different partner. Plus a tool that profiles any traffic group’s devices and apps.",
    did: "Linked visits to a persistent visitor id, studied conversions by visit number and time since last visit, and built a cohort tool showing each group against everyone else.",
    tools: ["SQL", "Redshift", "Cohort analysis"],
    context: "Media.net · Customer acquisition · Nov — Dec 2026",
    status: "Completed · findings feed a running list of product levers",
    highlights: [
      { value: "~1 in 2", label: "people return within 2 months" },
      { value: "Most", label: "return via a different partner" },
    ],
    approval: "approved",
  },
  {
    slug: "bot-traffic-check",
    n: "08",
    kicker: "DATA QUALITY",
    category: "TRAFFIC",
    title: "Is flagged bot traffic costing real money?",
    problem: "Raw “bad traffic” rates looked alarming for one campaign, and nobody knew if revenue was at risk.",
    outcome: "No revenue leak. Crawler re-hits were inflating the bad share, and the join behind the answer matched about 99.7% of records.",
    did: "Joined bot-check results to click records, validated the match quality, segmented the suspicious activity and traced the inflated share to crawler re-hits.",
    tools: ["SQL", "Redshift", "Data quality"],
    context: "Media.net · Traffic quality",
    status: "Completed investigation",
    highlights: [
      { value: "No", label: "revenue leak found" },
      { value: "~99.7%", label: "join match rate" },
    ],
    approval: "approved",
  },
  {
    slug: "warehouse-observability",
    n: "09",
    kicker: "OBSERVABILITY",
    category: "DATA PLATFORM",
    title: "Seeing what the data warehouse was doing",
    problem: "There was no structured view of who used the warehouse, where time went, or when queries queued up.",
    outcome: "Teams can drill from a daily trend straight to the queries behind it, which wasn’t possible before.",
    did: "Built a query-performance dashboard. Found the default history window was too short and moved the reporting to a persisted dataset.",
    tools: ["SQL", "Redshift", "Tableau"],
    context: "Media.net · Data platform",
    status: "Shipped · dashboard built on a persisted dataset",
    highlights: [
      { value: "Kept", label: "query history that used to expire" },
      { value: "Trend → query", label: "drill-down path for teams" },
    ],
    approval: "approved",
  },
  {
    slug: "metric-investigations",
    n: "10",
    kicker: "PRODUCT ANALYTICS",
    category: "THE METHOD",
    title: "Turning “something looks off” into answers",
    problem:
      "Funnel drops, reporting mismatches and experiment readouts kept needing a clear, defensible cause, and the movement alone didn’t explain what had happened.",
    outcome: `${INVESTIGATION_COUNT} written investigations, each with the cause, impact, status and next step.`,
    did: "Check definitions, freshness and joins before trusting a number; segment; compare periods or cohorts; rule suspects out; write it up so the team can act.",
    tools: ["SQL", "Tableau", "Product analytics"],
    context: "Media.net · Many investigations, one method",
    status: "Ongoing practice",
    highlights: [
      { value: INVESTIGATION_COUNT, label: "investigations written up" },
      { value: "5", label: "steps, every time" },
    ],
    approval: "approved",
  },
  {
    slug: "advertiser-reactivation-idea",
    n: "11",
    kicker: "PRODUCT THINKING",
    category: "PROPOSAL",
    title: "Finishing a half-filled form inside the email",
    problem:
      "People drop out of long forms with most fields done. Re-engagement emails can bring them back, but each click back to a page loses more of them.",
    outcome: "A proposal, not a shipped product: what to build, the riskiest assumption, and how to test it cheaply.",
    did: "Wrote it up as a product bet: interactive email that keeps the remaining fields inside the message, a one-tap “still interested?”, and an AI-agent follow-up call on yes.",
    tools: ["Product thinking", "Experiment design"],
    context: "Personal write-up · not a company roadmap",
    status: "Idea stage · write-up",
    highlights: [
      { value: "1 tap", label: "“still interested?”" },
      { value: "2", label: "cheap tests before building" },
    ],
    approval: "approved",
  },
  {
    slug: "apex-ai-platform",
    n: "12",
    kicker: "APEX",
    category: "AI PLATFORM",
    title: "Turning a basic internal chatbot into a business platform",
    problem:
      "Staff had data spread across SAP reports and spreadsheets, and only a very basic internal AI assistant to help.",
    outcome: "Live on its own domain, presented to the MD, and handed over with documentation.",
    did: "Rebuilt and rebranded it as Apex with Claude Code: SAP report integration, inventory and sales modules, and email alerts.",
    approach:
      "Gathered requirements from each team first, built role-based access with admin approval and OTP signup, then tuned login, response time and stability.",
    tools: ["Python", "Flask", "AI", "SAP APIs"],
    context: "RP Tech India · AI Centre of Excellence · Feb — May 2026",
    status: "Shipped · live 30 Apr 2026 · handed over 12 May 2026",
    highlights: [
      { value: "13 Apr", label: "presented to the MD" },
      { value: "30 Apr", label: "live on its own domain" },
      { value: "12 May", label: "handed over with docs" },
    ],
    approval: "approved",
  },
  {
    slug: "daily-logistics-report",
    n: "13",
    kicker: "AUTOMATION",
    category: "IMPORTS TEAM",
    title: "Daily logistics report, built to run itself",
    problem:
      "A 3–4 hour daily task: filtering large Excel files, mapping coordinators across 60+ brands and emailing people one by one, with a high risk of errors.",
    outcome: "Zero manual intervention and consistent daily reports, tested and production-ready.",
    did: "Built a Python dispatcher to process the source data, map the relevant coordinators, create structured reports and send them automatically.",
    tools: ["Python", "pandas", "openpyxl", "SAP API", "SMTP"],
    context: "RP Tech India · Imports team",
    status: "Shipped · production-ready 16 Apr 2026",
    highlights: [
      { value: "3–4 hrs", label: "of manual work removed, daily" },
      { value: "60+", label: "brands mapped to coordinators" },
      { value: "Zero", label: "manual steps left" },
    ],
    approval: "approved",
  },
  {
    slug: "invoice-inbox-automation",
    n: "14",
    kicker: "WORKFLOW",
    category: "FINANCE OPERATIONS",
    title: "Invoice inbox automation",
    problem:
      "Invoice emails arrived from 20+ companies across 24 mailboxes, with inconsistent inputs and heavy manual sorting.",
    outcome: "A stable, team-owned setup, handed over after testing and migration.",
    did: "Built Power Automate flows with SharePoint and structured Outlook folders. The first central-flow design broke on inconsistent inputs, so I rebuilt it as independent per-company flows.",
    tools: ["Power Automate", "SharePoint", "Outlook"],
    context: "RP Tech India · Finance operations",
    status: "Shipped · tested, migrated and handed over",
    highlights: [
      { value: "24", label: "mailboxes automated" },
      { value: "20+", label: "companies' invoices" },
      { value: "1 → many", label: "central flow rebuilt per company" },
    ],
    approval: "approved",
  },
];
