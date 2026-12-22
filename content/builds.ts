import { IEEE_PAPER_URL } from "./journey";

// Projects: resume projects first, then things I build on my own. Screenshots use sample data only.

export type Build = {
  name: string;
  tag: string;
  body: string;
  tools: string[];
  /** Screenshot. Without one, the card shows a styled panel with `glyph`. */
  image?: { src: string; alt: string };
  glyph?: string;
  /** Where the card leads: a case study, a paper, or a public repo. */
  link?: { href: string; label: string };
  /** Shown before "See all". */
  featured?: boolean;
};

export const buildsIntro = {
  eyebrow: "06 / PROJECTS",
  before: "Things I’ve",
  accent: "built.",
  intro:
    "Dashboards, platforms and pipelines from my resume, a published paper, and the apps I build on my own time. Screenshots use sample data.",
};

/** The Fun-Projects repo. Undefined while it is private. */
export const BUILDS_REPO: string | undefined = undefined;

export const builds: Build[] = [
  {
    name: "Enterprise Internal Audit & Risk Analytics",
    tag: "PERSONAL · POWER BI",
    body: "Finance, HR, Procurement and Audit datasets from Kaggle, treated as one company: cleaned in Excel, joined in Power Query, modelled in Power BI, with a dashboard per department and an executive view on top. It showed Finance with high spend variation and the most audit risk, Procurement leaning on a few vendors, and HR attrition creeping up.",
    tools: ["Power BI", "Power Query", "Excel"],
    glyph: "RISK",
    featured: true,
  },
  {
    name: "AI-Powered Enterprise Operations Platform",
    tag: "IT & OPERATIONS · PLATFORM",
    body: "Apex: SAP data, inventory and reporting in one modular platform with role-based access and live API integrations. Presented to the MD, live on its own domain, handed over with docs.",
    tools: ["Python", "Flask", "SAP APIs", "Power BI"],
    glyph: "APEX",
    link: { href: "/work/apex-ai-platform", label: "Case study →" },
    featured: true,
  },
  {
    name: "Logistics Intelligence & Automated MIS Reporting",
    tag: "IMPORTS & LOGISTICS · PIPELINE",
    body: "An end-to-end reporting pipeline applying 4 business rules to flag exceptions like clearance delays and missing transit data, with an MIS dashboard and coordinator-wise reports sent automatically.",
    tools: ["Python", "SAP API", "Excel"],
    glyph: "MIS",
    link: { href: "/work/daily-logistics-report", label: "Case study →" },
    featured: true,
  },
  {
    name: "Invoice Inbox Automation",
    tag: "FINANCE · WORKFLOW",
    body: "Invoice emails from 20+ companies across 24 mailboxes, sorted and filed by independent per-company flows after a single central flow broke on messy inputs. Handed over to the finance team.",
    tools: ["Power Automate", "SharePoint", "Outlook"],
    glyph: "24",
    link: { href: "/work/invoice-inbox-automation", label: "Case study →" },
  },
  {
    name: "Decentralized Ticketing on the Blockchain",
    tag: "RESEARCH · IEEE HSWTECH-2025",
    body: "Co-authored and presented a blockchain ticketing model using smart contracts to make event access more transparent, cut fraud and secure digital tickets.",
    tools: ["Blockchain", "Smart contracts", "Research"],
    glyph: "IEEE",
    link: IEEE_PAPER_URL ? { href: IEEE_PAPER_URL, label: "Read the paper ↗" } : undefined,
    featured: true,
  },
  {
    name: "Preem OS",
    tag: "PERSONAL DASHBOARD",
    body: "My own daily dashboard: office days and holidays on the calendar, gym and runs, CAT / CET / GMAT syllabus with tick boxes, projects and music, with its data backed up to GitHub.",
    tools: ["JavaScript", "AI"],
    image: { src: "/builds/preem-os.jpg", alt: "Preem OS home screen with a daily habit ring, quick actions and weekly stats (sample data)" },
    featured: true,
  },
  {
    name: "Project Planner",
    tag: "PLANNING TOOL",
    body: "Write a short brief and get phases, dependencies, a critical path, capacity checks and a Gantt chart, plus a “what if it slips?” view.",
    tools: ["JavaScript", "AI"],
    image: { src: "/builds/project-planner.jpg", alt: "Project Planner overview of a sample project: progress, milestones, risks and team capacity" },
    featured: true,
  },
  {
    name: "Reel Idea Lab",
    tag: "CREATIVE TOOL",
    body: "Drop in photos and clips; it scores each shot in the browser (sharpness, faces, motion) and plans a reel cut to the beat, with hook ideas.",
    tools: ["JavaScript", "Computer vision"],
    image: { src: "/builds/reel-idea-lab.jpg", alt: "Reel Idea Lab with six sample shots scored for a beat-timed reel" },
  },
  {
    name: "Tripper",
    tag: "RIDING",
    body: "Ride navigator with a handlebar pod that mirrors the next turn, including the Bluetooth reverse-engineering to talk to the pod.",
    tools: ["JavaScript", "Bluetooth"],
    glyph: "RIDE",
  },
  {
    name: "Media Sorter",
    tag: "UTILITY",
    body: "Sorts photo and video folders by date, finds duplicates, and can undo every move.",
    tools: ["JavaScript", "File System API"],
    glyph: "SORT",
  },
  {
    name: "NotchPrompter",
    tag: "UTILITY",
    body: "A teleprompter that sits next to your webcam. The Windows version stays hidden from screen sharing.",
    tools: ["JavaScript", "Windows"],
    glyph: "CUE",
  },
  {
    name: "Closetly",
    tag: "LIFESTYLE",
    body: "Wardrobe app: removes photo backgrounds, suggests outfits for the weather, and has a shopping check before you buy.",
    tools: ["JavaScript", "ML"],
    glyph: "FIT",
  },
  {
    name: "Chat Verdict",
    tag: "ANALYTICS, FOR FUN",
    body: "Shows how balanced a WhatsApp or iMessage chat is: who starts, who replies, how fast. Computed on your device.",
    tools: ["JavaScript", "Parsing"],
    glyph: "CHAT",
  },
  {
    name: "Lyric Lab",
    tag: "MUSIC",
    body: "Writes song lyrics with proper structure, in English, Hinglish or Hindi.",
    tools: ["JavaScript", "AI"],
    glyph: "LYRIC",
  },
  {
    name: "Bloom, Freebuy, Footed, Puff Tracker",
    tag: "SMALL EXPERIMENTS",
    body: "A 3D flower grown from a name, a pretend shop with demand-based prices, a “who pays the bill” joke app and an offline habit counter.",
    tools: ["JavaScript", "3D"],
    glyph: "+4",
  },
];
