import { AB_OWNER_SINCE, INVESTIGATION_COUNT } from "./stats";

export type JourneyNode = {
  meta: string[];
  heading: string;
  workedOn: string;
  learned: string;
  contributed: string;
  /** Extra links under the card. An item without href shows as a plain tag until the link exists. */
  links?: { label: string; href?: string }[];
  /** A short recommendation shown on the card, with who said it. */
  quote?: { text: string; by: string };
  current?: boolean;
};

export const journeyIntro = {
  eyebrow: "05 / JOURNEY",
  before: "How I got",
  accent: "here.",
  intro: "Newest first. Each stop taught me something the last one couldn’t.",
};

// The IEEE paper's public link. Leave undefined until it's available; the tag shows without a link.
export const IEEE_PAPER_URL: string | undefined = "https://drive.google.com/drive/folders/1z9_qSjS0JGott94XLTQAfEh279M7G65R";

// Newest → oldest.
export const journey: JourneyNode[] = [
  {
    meta: ["JUN 2026 — NOW · MEDIA.NET"],
    heading: "Product Analyst, Customer Acquisition.",
    workedOn:
      "Lead-gen funnels, traffic quality, A/B tests and tracking, with Redshift SQL and Tableau. Plus the monitors and alerts that watch them.",
    learned: "AdTech from the ground up, and how to turn a vague “something looks off” into a root cause.",
    contributed: `${INVESTIGATION_COUNT} written investigations, a monitoring page the team shares, alerts in production, and ownership of A/B testing since ${AB_OWNER_SINCE}.`,
    current: true,
  },
  {
    meta: ["FEB — MAY 2026 · RP TECH INDIA", "(RASHI PERIPHERALS)"],
    heading: "Intern, IT & Digital Transformation.",
    workedOn:
      "Python and Power Platform automations, Power BI reporting, and an internal AI operations platform called Apex.",
    learned: "How a large B2B distributor really runs, and why requirements gathering matters more than code.",
    contributed:
      "Built and improved workflows across Imports, Finance, BOS, Marketing and Lifestyle teams; presented Apex to the MD, then handed the work over cleanly.",
    // Excerpt of the LinkedIn recommendation (May 16, 2026); full text at the link below.
    quote: {
      text: "What stands out most about Preem is his bias for action. He is highly adaptive, quick to learn emerging technologies, and capable of executing complex AI workflows with impressive efficiency.",
      by: "Jeetendra Dhakane, Head of IT · managed me directly",
    },
    links: [
      { label: "Read the full recommendation on LinkedIn", href: "https://www.linkedin.com/in/preem-pareva-20240217b/details/recommendations/" },
    ],
  },
  {
    meta: ["2022 — 2026 · B.TECH COMPUTER SCIENCE ENGINEERING", "DWARKADAS J. SANGHVI COLLEGE OF ENGINEERING, MUMBAI"],
    heading: "Built, led, published.",
    workedOn:
      "Core CS with IoT, blockchain and cybersecurity, a co-authored paper on blockchain-based event ticketing presented at IEEE HSWTech-2025, and TRINITY, the flagship fest.",
    learned: "Theory gets you started. Real problems involve people, deadlines and incomplete information.",
    contributed:
      "As Vice Chairperson I helped lead a multi-day festival with 5,000+ attendees, working with a 40-member team across sponsorship, logistics and publicity.",
    links: [{ label: "IEEE HSWTech-2025 paper", href: IEEE_PAPER_URL }],
  },
];
