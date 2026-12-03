// Everything here is made-up, illustrative data. It shows how I read numbers,
// not any real company figure. The UI labels it as such.

export const playgroundIntro = {
  eyebrow: "TRY IT · ILLUSTRATIVE DATA",
  heading: "Two of these ideas, hands-on.",
  note: "Made-up numbers, real habits.",
};

// 28 days of daily visits (made up): weekly weekend dips, a one-day spike, then a step down.
export const torchSeries: number[] = [
  100, 104, 102, 106, 103, 84, 81, 105, 108, 172, 104, 107, 86, 83, 106, 109, 105, 108, 82, 78, 80, 82, 79, 64, 62, 81, 80, 78,
];

export type TorchNote = { day: number; title: string; body: string };

export const torch = {
  title: "Find what moved the number",
  hint: "Move your cursor, or drag a finger, over the chart. The torch shows what a quick glance misses.",
  idle: "Nothing in the beam yet. There are three things to find.",
  lightsOn: "Turn the lights on",
  lightsOff: "Back to torch mode",
  notes: [
    { day: 5, title: "Weekend dip", body: "Happens every week. Not a problem." },
    { day: 9, title: "One-day spike", body: "Crawler re-hits counted as visits. Not real users." },
    { day: 18, title: "Step down", body: "A settings change went live here. Check the change log first." },
  ] as TorchNote[],
};

export type AbMetric = {
  id: string;
  label: string;
  unit: string;
  control: number;
  variant: number;
  verdict: string;
};

export const ab = {
  title: "A win that's really a loss",
  intro: "Same test, three metrics. Pick one.",
  metrics: [
    { id: "ctr", label: "Click-through", unit: "%", control: 4.2, variant: 4.7, verdict: "Variant wins. If you stop here, you ship it." },
    { id: "cvr", label: "Conversion", unit: "%", control: 18.0, variant: 16.4, verdict: "More clicks, but worse ones. Fewer of them convert." },
    { id: "rpv", label: "Revenue / visitor", unit: "$", control: 0.76, variant: 0.74, verdict: "The number the business cares about went down. Don't ship." },
  ] as AbMetric[],
};
