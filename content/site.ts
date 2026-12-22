import type { Approval } from "@/lib/flags";

const PRODUCTION_URL = "https://preempareva.vercel.app";

// Explicit URL first, then the real production domain for production deploys (Vercel's
// VERCEL_PROJECT_PRODUCTION_URL can be an auto-generated alias), then the per-deployment URL
// for previews, so canonical/OG/sitemap never point at localhost on Vercel.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit;
  if (process.env.VERCEL_ENV === "production") return PRODUCTION_URL;
  const vercel = process.env.VERCEL_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl().replace(/\/$/, "");

export const site = {
  name: "Preem Pareva",
  brand: "PREEM PAREVA",
  role: "Product Analyst",
  company: "Media.net",
  location: "Mumbai",
  positioning: "Business × Technology × Analytics",
  seo: {
    title: "Preem Pareva — Product Analyst in AdTech",
    description:
      "Product Analyst at Media.net in Mumbai. I find out why a metric moved, prove the fix with an experiment, and build the monitor so it doesn’t happen again.",
  },
  nav: [
    { id: "impact", label: "Impact" },
    { id: "work", label: "Work" },
    { id: "play", label: "Play" },
    { id: "journey", label: "Journey" },
    { id: "builds", label: "Projects" },
    { id: "off-duty", label: "Off-duty" },
  ],
  hero: {
    eyebrow: "PRODUCT ANALYST · ADTECH — MUMBAI",
    lines: ["TURNING DATA,", "TECH & IDEAS INTO", "BUSINESS"],
    accent: "impact.",
    statementPrefix: "I",
    statement: [
      "turn data into decisions.",
      "find out why a metric moved.",
      "prove the fix with an experiment.",
      "build the monitor so it doesn’t happen again.",
    ],
    intro:
      "Product Analyst in AdTech at Media.net. Computer engineer. I run A/B tests, chase root causes and build the dashboards and alerts that catch the next one.",
    primaryCta: { label: "See the receipts ↓", href: "#impact" },
    secondaryCta: { label: "Let’s talk ↗", href: "#contact" },
    status: [
      { label: "NOW", value: "PRODUCT ANALYST @ MEDIA.NET" },
      { label: "", value: "CURRENTLY: A/B TESTS · LEAD-GEN FUNNELS · MONITORING", dot: true },
    ],
    ticker: [
      "Python",
      "SQL",
      "Tableau",
      "Power BI",
      "Redshift",
      "Excel",
      "Power Automate",
      "Header bidding",
      "RTB",
      "Lead gen",
      "A/B tests",
      "Git",
    ],
  },
  // One short route per kind of visitor, shown right under the hero.
  paths: [
    {
      who: "IN A HURRY?",
      title: "The 30-second version",
      body: "Product analyst in AdTech, computer engineer, ships tools as well as analysis.",
      links: [
        { label: "Resume ↓", href: "/Preem_Pareva_Resume.pdf" },
        { label: "Results →", href: "#impact" },
      ],
    },
    {
      who: "HIRING FOR PRODUCT OR DATA?",
      title: "How I work a problem",
      body: "Real cases, anonymised: what moved, how I found out why, what changed after.",
      links: [{ label: "Case studies →", href: "#work" }],
    },
    {
      who: "FELLOW ANALYST?",
      title: "Solve an incident",
      body: "A metric just dropped. Work it through step by step, against the clock.",
      links: [{ label: "Incident Room →", href: "#incident" }],
    },
    {
      who: "JUST CURIOUS?",
      title: "The person, not the CV",
      body: "Projects and apps I’ve built, the gym, F1, bikes and a lot of music.",
      links: [
        { label: "Projects →", href: "#builds" },
        { label: "Off-duty →", href: "#off-duty" },
      ],
    },
  ],
  about: {
    eyebrow: "01 / ABOUT",
    before: "Hi, I’m",
    accent: "Preem.",
    intro: "I’m the person who asks “but why did that number move?” and then can’t sleep until I find out.",
    bio: [
      "I’m a computer engineer who ended up loving the business side of technology. At Media.net I work on customer acquisition and lead generation: funnels, traffic quality, experiments, and the data behind them.",
      "Before that I spent a few months at RP Tech turning slow, manual enterprise processes into automations, dashboards and an internal AI platform.",
      // [[highlight]] marks the phrase rendered with the soft lime highlight.
      "I learn by building things, breaking them, and [[figuring out why]]. I’m also the extrovert in the room: I helped lead a 5,000+ person college fest, and I’m happiest when I can explain a messy technical thing to a non-technical person in two minutes.",
    ],
    photo: { src: "/preem.jpg", alt: "Preem Pareva, smiling, arms crossed, at the office in Mumbai" },
    tiles: [
      {
        label: "HOW I APPROACH PROBLEMS",
        title: "Question, break down, test.",
        body: "Check the data is real, segment it, make several guesses, kill the wrong ones.",
      },
      {
        label: "WHAT PULLS ME IN",
        title: "Experiments & automation",
        body: "Anything where a hunch can become a measured result, or a boring task can disappear.",
      },
      {
        label: "CURRENTLY",
        title: "Owning the A/B tests",
        body: "Setting up, watching and reading out experiments at Media.net. CAT and GMAT prep on the side.",
      },
    ],
    askMeAbout: ["funnels", "building with AI", "A/B tests", "running a fest", "Ferrari"],
  },
  contact: {
    eyebrow: "08 / CONTACT",
    before: "Let’s build",
    accent: "something.",
    body: "Hiring, building, or just good AdTech chat? I reply fast.",
    bonus: "Email gets the fastest reply, usually the same day.",
    // Revealed by breaking the glass: things that aren't anywhere else on the page.
    secrets: [
      "Seen Seedhe Maut live four times, KR$NA twice.",
      "Built this site with an AI pair, then checked every number in it against my notes.",
      "My personal dashboard tells me when my gym is closed.",
      "13 small apps built outside work, from a ride navigator to a reel planner.",
    ],
    email: "prempareva12@gmail.com",
    // Taken from the link embedded in the resume PDF.
    linkedin: "https://www.linkedin.com/in/preem-pareva-20240217b/",
    resume: {
      href: "/Preem_Pareva_Resume.pdf",
      approval: "approved" as Approval,
    },
    footer: ["© 2026 PREEM PAREVA", "MUMBAI, INDIA"],
  },
};
