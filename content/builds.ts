// Side builds: things I make outside work. Screenshots use sample data only.

export type Build = {
  name: string;
  tag: string;
  body: string;
  image?: { src: string; alt: string };
  /** Public link. Leave undefined while the repo is private; the card then shows without a link. */
  href?: string;
};

export const buildsIntro = {
  eyebrow: "06 / BUILDS",
  before: "Things I make",
  accent: "for fun.",
  intro:
    "Small apps that run in the browser: no build step, no account, nothing leaves the device unless you ask the AI. Every app has an end-to-end smoke test in a real browser.",
};

/** The Fun-Projects repo. Undefined while it is private. */
export const BUILDS_REPO: string | undefined = undefined;

export const builds: Build[] = [
  {
    name: "Preem OS",
    tag: "PERSONAL DASHBOARD",
    body: "My own daily dashboard: office days and holidays on the calendar, gym and runs, CAT / CET / GMAT syllabus with tick boxes, projects and music, with its data backed up to GitHub.",
    image: { src: "/builds/preem-os.jpg", alt: "Preem OS home screen with a daily habit ring, quick actions and weekly stats (sample data)" },
  },
  {
    name: "Project Planner",
    tag: "PLANNING",
    body: "Write a short brief and get phases, dependencies, a critical path, capacity checks and a Gantt chart, plus a “what if it slips?” view.",
    image: { src: "/builds/project-planner.jpg", alt: "Project Planner overview of a sample project: progress, milestones, risks and team capacity" },
  },
  {
    name: "Reel Idea Lab",
    tag: "CREATIVE TOOL",
    body: "Drop in photos and clips; it scores each shot in the browser (sharpness, faces, motion) and plans a reel cut to the beat, with hook ideas.",
    image: { src: "/builds/reel-idea-lab.jpg", alt: "Reel Idea Lab with six sample shots scored for a beat-timed reel" },
  },
];

/** The rest, as one-liners. */
export const moreBuilds: string[] = [
  "Tripper: ride navigator with a handlebar pod",
  "Media Sorter: sorts photos by date, finds duplicates, can undo",
  "NotchPrompter: teleprompter by the webcam, hidden from screen share",
  "Closetly: wardrobe and outfits for the weather",
  "Chat Verdict: how balanced a chat is, computed on your device",
  "Lyric Lab: song lyrics in English, Hinglish or Hindi",
  "…and a few jokes: Bloom, Puff Tracker, Freebuy, Footed",
];
