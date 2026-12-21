import type { Approval } from "@/lib/flags";
import { INVESTIGATION_COUNT } from "./stats";

export { INVESTIGATION_COUNT };

export type Stat = {
  value: string;
  label: string;
  body: string;
  detail?: string;
  /** Case study that backs the number up. */
  href?: string;
  approval: Approval;
};

export type Chapter = {
  eyebrow: string;
  heading: string;
  intro: string;
  stats: Stat[];
};

export const impactIntro = {
  eyebrow: "03 / IMPACT",
  before: "The",
  accent: "receipts.",
  intro:
    "Newest first. Every figure comes from my own project notes and links to the story behind it. Where the numbers belong to the business, they’re rounded or shown as before and after.",
};

export const chapters: Chapter[] = [
  {
    eyebrow: "NOW · PRODUCT ANALYST, MEDIA.NET",
    heading: "Finding the real cause, then making sure it’s caught next time.",
    intro:
      "Funnels, experiments and tracking in lead generation: separating real breaks from false alarms, and building the monitors and alerts that catch the next one.",
    stats: [
      {
        value: "~5% → ~0.4%",
        label: "a false alarm, resolved",
        body: "A tracking failure rate that looked like a break was mostly conversions that can never succeed. The real rate was about a tenth of it.",
        href: "/work/postback-false-alarm",
        approval: "approved",
      },
      {
        value: "4 of 4",
        label: "suspects ruled out with data",
        body: "Survey questions fell 19%. Not the vertical, the mix, skipping or a new filter: offers had been switched off. Traced to who changed what, and when.",
        href: "/work/survey-questions-drop",
        approval: "approved",
      },
      {
        value: "39 → 5",
        label: "alerts in a replayed week",
        body: "Rebuilt a broken alert rate and replayed it before shipping. Fewer alerts, and real spikes still fire.",
        href: "/work/production-alerts",
        approval: "approved",
      },
      {
        value: INVESTIGATION_COUNT,
        label: "investigations written up",
        body: "Each with the cause, the impact, the status, the next step and the suspects that were ruled out.",
        href: "/work/metric-investigations",
        approval: "approved",
      },
    ],
  },
  {
    eyebrow: "BEFORE · INTERN, RP TECH",
    heading: "Taking manual work off people’s plates.",
    intro:
      "Spotting daily routines that quietly ate hours, then rebuilding them as pipelines that run without anyone touching them.",
    stats: [
      {
        value: "3–4 hrs",
        label: "saved, every single day",
        body: "A daily logistics report that needed hours of filtering, mapping and emailing now builds and sends itself.",
        href: "/work/daily-logistics-report",
        approval: "approved",
      },
      {
        value: "24",
        label: "inboxes automated",
        body: "Invoice emails across 20+ companies, handled by independent flows after my first single-flow design didn’t hold up.",
        href: "/work/invoice-inbox-automation",
        approval: "approved",
      },
      {
        value: "4 → 1",
        label: "OEM scripts, one pipeline",
        body: "Four vendors’ serial-number workflows now run as one Python file with SQL-ready output.",
        approval: "approved",
      },
    ],
  },
];
