import type { Bi } from "./i18n";

export type Section = { heading: Bi; body: Bi };

// engagement weight
export type EngagementSignal = {
  action: string;          // "Reply", "Like", "Retweet", ...
  weight: number;          // current best estimate of multiplier
  zh: string;              // CN label
  kind: "positive" | "negative" | "neutral" | "media";
  note: Bi;
};

export type PatternNode = {
  slug: string;
  kind: "hook" | "structure" | "thread" | "viral" | "format";
  title: Bi;
  subtitle: Bi;
  kernel: Bi;
  example: Bi;             // a worked tweet example (rendered as a quote block)
  why: Bi;                 // why it works against the algorithm
  related: string[];
};

export type FounderProfile = {
  slug: string;
  name: string;
  handle: string;          // "@naval" — no link, just the handle
  tier: "icon" | "operator" | "crypto" | "rising";
  kernel: Bi;
  strategy: Bi;
  template: Bi;            // a typical post structure they run
  related: string[];
};

export type TimingNote = {
  window: string;          // "09:00–11:00 ET, Tue/Wed/Thu"
  audience: Bi;
  why: Bi;
};

export type AntiPattern = {
  slug: string;
  title: Bi;
  cost: string;            // "−40–70% reach"
  note: Bi;
};

export type ChecklistItem = {
  id: string;
  group: Bi;               // "Pre-post", "First 15 min", "First hour", "Next day"
  text: Bi;
};
