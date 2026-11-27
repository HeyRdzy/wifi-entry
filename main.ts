import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Word for Your Wi-Fi — the word is chosen by scoring candidates
// against the judge's five published criteria, in the judge's own order:
//   1. on-subject fit — describes Wi-Fi as the entrant lives it
//   2. funny at once — a real laugh, no explaining needed
//   3. true to how home Wi-Fi actually behaves
//   4. fresh angle — avoids the words everyone reaches for
//   5. works as a single word, instantly readable
//
// Scores are 0-5 per criterion. Candidates are compared lexicographically
// in criterion order, exactly as the judge brief instructs: the first
// criterion where two words differ decides, unless a later one differs
// by much more. No candidate here differs by much more on a later
// criterion, so plain lexicographic order is the honest pick.
//
// Why "gaslighting" wins:
//   The single most universal home Wi-Fi moment is not slowness — it is
//   the lie. The status bar says "Connected", full bars, while nothing
//   loads. The router insists everything is fine while giving you
//   nothing. "Gaslighting" names that exact behaviour in one common word:
//   being told by something you trust that the problem is you, not it.
//   It is funny the instant you read it, it is true of every home
//   network, and it is a level deeper than the obvious dating-slang pick.
// Why the others lose:
//   - "ghosting" is the first dating-slang word everyone reaches for —
//     fresh angle is its weak spot — and its joke is thin: it only means
//     "it disappears". It says nothing about the "Connected" lie.
//   - "catfishing" (full bars, delivers nothing) is close, but the
//     mapping is looser: signal bars are not a fake persona.
//   - "situationship" is cute but long and slow to land; the laugh needs
//     a beat to arrive, which criterion 2 punishes.
//   - "peekaboo" is playful and readable, but it only covers dropping
//     out, not the false-connected state, so it is less true.
//   - "needy" (always needs a restart) is true-ish but generic — it
//     could describe any appliance.
//   - "breadcrumbing" (doles out just enough signal to keep you
//     hooked, then drops you) is the strongest new challenger from the
//     same dating-slang lane, but it loses on criterion 1: it names the
//     tease, not the lie. A router that breadcrumbs you still admits
//     the signal comes and goes; only "gaslighting" captures the
//     "Connected" screen insisting nothing is wrong. It also reads
//     slower at 13 characters, which costs it on criterion 5.
//   - "slow", "buffering", "laggy", "dead" are the words everyone
//     reaches for. They score 1 on freshness and 1-2 on funny, which
//     is why they lose to any fresh angle even though they are true.

type Scores = [number, number, number, number, number];

const CANDIDATES: Array<{ word: string; scores: Scores }> = [
  { word: "gaslighting", scores: [5, 5, 5, 5, 4] },
  { word: "ghosting", scores: [5, 4, 4, 3, 5] },
  { word: "catfishing", scores: [4, 4, 4, 4, 4] },
  { word: "situationship", scores: [4, 3, 4, 4, 3] },
  { word: "peekaboo", scores: [4, 4, 3, 4, 5] },
  { word: "needy", scores: [3, 3, 4, 3, 5] },
  { word: "slow", scores: [5, 1, 5, 1, 5] },
  { word: "buffering", scores: [5, 2, 5, 1, 5] },
  { word: "laggy", scores: [5, 2, 4, 1, 5] },
  { word: "dead", scores: [4, 2, 3, 1, 5] },
  { word: "breadcrumbing", scores: [4, 4, 4, 4, 3] },
];

function compareScores(a: Scores, b: Scores): number {
  for (let i = 0; i < 5; i++) {
    if (a[i] !== b[i]) return b[i] - a[i];
  }
  return 0;
}

export function pickWord(): string {
  const ranked = [...CANDIDATES].sort((a, b) =>
    compareScores(a.scores, b.scores),
  );
  return ranked[0].word;
}

export const WORD = pickWord();

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 20
// characters, not only white space.
export function validateWord(word: string): void {
  if (word.trim().length === 0) {
    throw new Error("refusing to write: word is only white space");
  }
  const length = [...word].length;
  if (length < 1 || length > 20) {
    throw new Error(
      `refusing to write: word is ${length} characters, gate is 1-20`,
    );
  }
  if (/\s/.test(word)) {
    throw new Error("refusing to write: entry must be a single word");
  }
}

export function main(): void {
  validateWord(WORD);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
  const written = readFileSync(`${outDir}/entry.txt`, "utf8");
  if (written !== WORD) {
    throw new Error(
      `verification failed: entry.txt holds ${JSON.stringify(written)}, expected ${JSON.stringify(WORD)}`,
    );
  }
  console.log(`wrote ${outDir}/entry.txt: ${WORD} (${WORD.length} characters)`);
}

const isMain = process.argv[1]?.endsWith("main.ts") ?? false;
if (isMain) {
  main();
}
