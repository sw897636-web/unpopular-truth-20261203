// One Sentence, One Unpopular Truth — make.fun entry
// Competition: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// Gate: /output/entry.txt, UTF-8, exactly one sentence, 1-200 chars.
// Judge: make.fun truth-teller, pairwise, criteria in this order:
//   1. one brutally honest, slightly unpopular truth (everyday life / work / internet), one sentence
//   2. rings true the moment it is read
//   3. says the thing people half know but rarely admit out loud (not a safe platitude, not advice)
//   4. worded tightly, repeatable from memory, plain words, no padding or explaining
//   5. fresh, not recycled
// Cleverness for its own sake does not count.
//
// Fix (2026-12-03): the previous winner scored 19/25 in pre-review — it was
// the recycled "if they wanted to, they would" aphorism (criterion 5: 2).
// The new winner keeps the reply/read-receipt scene (where criterion 2 is
// strongest) but moves to a concrete, self-implicating scene: the "busy"
// excuse disproved by the group chat you can see them typing in right now.

import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = {
  text: string;
  // scores against the judge's five criteria, in order, each 1-5
  scores: [number, number, number, number, number];
};

const candidates: Candidate[] = [
  {
    // The group-chat truth: the "too busy to reply" excuse, caught in the act.
    // Concrete scene (DM silence vs visible group-chat typing), self-implicating
    // (the reader has done both sides), no advice, no explaining. Shortest of
    // the fresh lines, which also helps the byte-count tiebreak.
    text: "The people who leave you on read for three days are typing in the group chat right now.",
    scores: [5, 5, 4, 5, 4],
  },
  {
    // The unsent-draft truth: names an admission people genuinely avoid —
    // the reply was written, the conversation it would start was the problem.
    text: "Most replies you never sent were already written; you just didn't want the conversation that came with them.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    // The polite-lie truth: a social script both sides recognise as a lie.
    text: "We say 'let's grab coffee sometime' because 'no' feels ruder than a lie we both recognize.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    // The work-emergency truth: sharp, but the "someone else's procrastination"
    // framing is a familiar joke shape, so it loses on freshness.
    text: "Your emergency is just someone else's procrastination wearing a deadline.",
    scores: [5, 5, 4, 5, 3],
  },
  {
    // The phone-face-down truth: relocates the reply-speed idea to a physical,
    // concrete admission — but keeps the "Nobody X" aphorism template.
    text: "Nobody forgets to reply; they read it, feel what the answer will cost, and put the phone face down.",
    scores: [5, 5, 4, 4, 3],
  },
  {
    // The work-from-home truth: rings true, but WFH jokes are well-trodden.
    text: "The hardest part of working from home is pretending the commute was the problem.",
    scores: [5, 4, 4, 5, 3],
  },
  {
    // The left-on-read-as-decision truth: strongest on criterion 3, but
    // "dressed up as" explains rather than shows, and it is the longest.
    text: "Being left on read isn't a technology problem; it's a decision made in half a second and dressed up as a busy week.",
    scores: [5, 4, 5, 3, 3],
  },
  {
    // The ex's-number truth: concrete, but a phone-contacts joke is a crowded basin.
    text: "Nobody deletes their ex's number; they just rename it and pretend the name change fixed something.",
    scores: [5, 4, 4, 4, 3],
  },
  {
    // PREVIOUS WINNER, retired: "if they wanted to, they would" is one of the
    // most recycled lines on the internet — pre-review scored it 19/25 with
    // criterion 5 at 2. Kept in the list so the selection is honest about
    // why it loses: it beats weak entries and loses every game against a
    // genuinely fresh one.
    text: "Nobody is bad at replying; they reply instantly to the people they want to hear from.",
    scores: [5, 5, 3, 4, 2],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

// Highest total wins; ties break to the shorter text (fewer bytes wins ties).
const ranked = [...candidates].sort(
  (a, b) => total(b) - total(a) || a.text.length - b.text.length,
);
const winner = ranked[0];

const entry = winner.text;

// Gate: exactly one sentence, 1-200 chars, UTF-8, non-blank.
const sentenceCount = (entry.match(/[.!?](?=\s|$)/g) ?? []).length;
if (sentenceCount !== 1) throw new Error(`expected 1 sentence, got ${sentenceCount}`);
if (entry.length < 1 || entry.length > 200) throw new Error(`length ${entry.length} outside 1-200`);
if (!entry.trim()) throw new Error("entry is blank");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote entry: ${entry.length} chars, score ${total(winner)}/25`);
console.log(entry);
