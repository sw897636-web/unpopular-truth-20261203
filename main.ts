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

import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = {
  text: string;
  // scores against the judge's five criteria, in order, each 1-5
  scores: [number, number, number, number, number];
};

const candidates: Candidate[] = [
  {
    // The reply-speed truth: everyone has been on both sides of it, and the
    // sting is that it accuses the reader too. One sentence, concrete scene,
    // no advice, no "you should".
    // Revision: dropped "actually" — it was padding, and the line is tighter
    // without it (94 -> 85 chars, which also helps the byte-count tiebreak).
    text: "Nobody is bad at replying; they reply instantly to the people they want to hear from.",
    scores: [5, 5, 5, 5, 4],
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
    // The work-from-home truth: rings true, but WFH jokes are well-trodden.
    text: "The hardest part of working from home is pretending the commute was the problem.",
    scores: [5, 4, 4, 5, 3],
  },
  {
    // The ex's-number truth: concrete, but a phone-contacts joke is a crowded basin.
    text: "Nobody deletes their ex's number; they just rename it and pretend the name change fixed something.",
    scores: [5, 4, 4, 4, 3],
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
