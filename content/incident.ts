// "Incident Room": a made-up investigation that walks through how I work.
// Every number here is illustrative. The UI labels it as such.

export const DAYS = 28;
export const DROP_FROM = 21; // index of the first broken day (day 22)

// Small deterministic wobble so lines look like real data but render the same on server and client.
function wobble(i: number, seed: number) {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}
function series(before: number, after: number, seed: number): number[] {
  return Array.from({ length: DAYS }, (_, i) => {
    const base = i >= DROP_FROM ? after : before;
    return Math.round((base + wobble(i, seed) * base * 0.035) * 10) / 10;
  });
}

export type Slice = { id: string; label: string; values: number[]; broken: boolean; delta: string };
export type Dimension = { id: string; label: string; slices: Slice[]; clue: string; even?: boolean };

export const dimensions: Dimension[] = [
  {
    id: "device",
    label: "Device",
    clue: "Mobile −58% · desktop flat · tablet flat",
    slices: [
      { id: "desktop", label: "Desktop", values: series(45, 45, 1), broken: false, delta: "flat" },
      { id: "mobile", label: "Mobile", values: series(40, 17, 2), broken: true, delta: "−58%" },
      { id: "tablet", label: "Tablet", values: series(15, 15, 3), broken: false, delta: "flat" },
    ],
  },
  {
    id: "source",
    label: "Traffic source",
    even: true,
    clue: "Every source −23% → evenly spread, not a source problem",
    slices: [
      { id: "search", label: "Search", values: series(50, 38.5, 4), broken: false, delta: "−23%" },
      { id: "social", label: "Social", values: series(30, 23.1, 5), broken: false, delta: "−23%" },
      { id: "partner", label: "Partner", values: series(20, 15.4, 6), broken: false, delta: "−23%" },
    ],
  },
  {
    id: "browser",
    label: "Browser",
    clue: "Safari −77% · chrome flat · other flat",
    slices: [
      { id: "chrome", label: "Chrome", values: series(55, 55, 7), broken: false, delta: "flat" },
      { id: "safari", label: "Safari", values: series(30, 7, 8), broken: true, delta: "−77%" },
      { id: "other", label: "Other", values: series(15, 15, 9), broken: false, delta: "flat" },
    ],
  },
];

export const total = series(100, 77, 10);
// After the fix is rolled out: a week more of data climbing back to baseline.
export const recovery = [84, 93, 98, 100.5, 99.2, 101, 100.3];

export const changeLog = [
  { day: 14, text: "Pricing page copy updated" },
  { day: 22, text: "Sign-up form v2 released (new validation script)" },
  { day: 25, text: "Welcome email template refreshed" },
];

export type Hypothesis = { id: string; text: string; correct: boolean; why: string };

export const hypotheses: Hypothesis[] = [
  {
    id: "campaign",
    text: "A marketing campaign was paused",
    correct: false,
    why: "A paused campaign would hit one traffic source. Every source fell by the same share.",
  },
  {
    id: "season",
    text: "It's a seasonal dip",
    correct: false,
    why: "Seasons don't pick one browser on one device. Desktop and Chrome are flat.",
  },
  {
    id: "form",
    text: "Sign-up form v2 broke on Safari mobile",
    correct: true,
    why: "Day 22 release + only Safari on mobile collapsed. The new validation script fails there.",
  },
];

export const abTest = {
  days: 7,
  control: { label: "Old form", rate: 2.1 },
  variant: { label: "Fixed form", rate: 9.4 },
  guardrail: "Lead quality score 0.82 → 0.83 · no hidden cost",
};

export const incidentCopy = {
  eyebrow: "INCIDENT ROOM · ILLUSTRATIVE DATA",
  alert: "Daily sign-ups fell 23% overnight.",
  task: "Find out why. You get my toolkit and a stopwatch.",
  steps: ["Check the data", "Segment it", "Explain it", "Test & fix"],
  closing: "Check, segment, explain, test, measure. It's the same loop I run on real data, just slower and with more coffee.",
};
