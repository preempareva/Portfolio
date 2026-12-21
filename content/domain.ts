// "Play" section: how I work a problem through (a short step strip), then the Incident Room.

export type Step = { id: string; label: string; explain: string };

export const playIntro = {
  eyebrow: "04 / PLAY",
  before: "Try my",
  accent: "job.",
  intro:
    "How I work a problem through, in six steps. Then a made-up incident to solve yourself, against the clock. The numbers are illustrative; the method is the real one.",
};

export const steps: Step[] = [
  {
    id: "moves",
    label: "A metric moves",
    explain: "Before reacting, ask what the business is trying to achieve and whether this movement matters for it. A metric moving is a clue, not a conclusion.",
  },
  {
    id: "check",
    label: "Check the data",
    explain: "Is the source fresh, is the grain what I think it is, can a join quietly duplicate or drop rows? Only then do I trust the number.",
  },
  {
    id: "explain",
    label: "Explain it",
    explain: "Segment it, make several guesses, kill the wrong ones with data. Write down what was ruled out, not just what was found.",
  },
  {
    id: "test",
    label: "Test the idea",
    explain: "If a change might help, test it properly and look past the headline metric for what it costs elsewhere. A win on one metric can hide a loss on another.",
  },
  {
    id: "fix",
    label: "Fix or automate",
    explain: "Fix the workflow first, then automate whatever someone is still doing by hand every day.",
  },
  {
    id: "measure",
    label: "Catch it next time",
    explain: "Did the fix move what it was meant to move? Then turn the check into a monitor or an alert so the next one gets caught early.",
  },
];
