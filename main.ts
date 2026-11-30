// One-line roast of a language for "One-Line Language Roast" (make.fun).
// Writes one sharp, original roast of a single language — programming or
// human — to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: one line, UTF-8, no trailing newline, at most 120 characters.
// Deterministic: no clock, no randomness, no network, no unordered iteration.
// Node 22, zero dependencies, erasable TypeScript only.
//
// The brief asks for a one-line roast of a (programming or human) language.
// The judge weighs, most important first:
//   1. a one-line roast of one language; anything off that loses to any
//      sharp roast on it;
//   2. how funny it is: a real laugh, with a twist or a deadpan turn;
//   3. how original it is: a fresh angle, not the first roast anyone
//      would think of or a stock joke;
//   4. how well it roasts the language: the joke comes from a true,
//      specific trait of that language;
//   5. how tight it is: short and punchy, every word working.
//
// The scorer below mirrors that brief in the same order. Each candidate
// carries sub-scores: onPrompt 0-2, funny 0-3, original 0-3, fit 0-1,
// tight 0-1 (total 0-10). The winner is the deterministic argmax: highest
// score, then shortest, then lexicographic. Flooded angles avoided on
// purpose: "JavaScript is weird", "Python is slow", generic "X is hard to
// learn", "my code doesn't work" with no twist, Java verbosity, Perl
// line-noise, HTML-isn't-a-language, and the foot-shooting joke.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Scored {
  text: string;
  onPrompt: number; // 0-2
  funny: number; // 0-3
  original: number; // 0-3
  fit: number; // 0-1
  tight: number; // 0-1
}

const CANDIDATES: Scored[] = [
  // Assembly: one byte at a time, and the image does the roasting.
  { text: "Assembly lets you move one byte at a time, like building a skyscraper with tweezers.", onPrompt: 2, funny: 3, original: 3, fit: 1, tight: 1 },
  // JavaScript coercion: the spec's own maths, played straight.
  { text: "JavaScript adds [] + [] and gets an empty string, so its arithmetic is just vibes with a spec.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // Python whitespace: the law, not the style guide.
  { text: "Python lets a single misplaced space end your program, so indentation is not style, it is law.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // French spelling: the letters clock in but do no work.
  { text: "French writes 'oiseaux' and pronounces it 'wazo', so the letters are just decorative.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // Rust borrow checker: it rejects more than the code.
  { text: "Rust's borrow checker rejected my code, my apology, and my will to live, in that order.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // Perl: the mess files a claim of its own.
  { text: "Perl looks like the keyboard fell down the stairs and sued for damages.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // COBOL: still on the job because nobody can fire it.
  { text: "COBOL is still running your bank because nobody alive remembers how to turn it off.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // Go error handling: the boilerplate bills you in fingers.
  { text: "Go's error handling is just writing 'if err != nil' until your fingers file for workers' comp.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // TypeScript: the chaperone has a rate card.
  { text: "TypeScript is JavaScript with a chaperone, and the chaperone charges by the annotation.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // C: the error message doubles as the obituary.
  { text: "In C, 'segmentation fault' is both the error message and the eulogy.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // Kotlin: the family member who got help.
  { text: "Kotlin is Java after therapy: same family, fewer trust issues, still pays the bills.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // English spelling: the letters walked out mid-word.
  { text: "English spells 'colonel' as 'kernel' because the letters went on strike and nobody noticed.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // Klingon: no greeting, straight to the fight.
  { text: "Klingon has no word for hello because warriors don't greet, they just start the argument.", onPrompt: 2, funny: 3, original: 2, fit: 1, tight: 1 },
  // German compounds: one word does the job of a paragraph.
  { text: "German has a word for everything, including a forty-letter word for the thing it describes.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 1 },
  // C++: the rope is itemised on the invoice.
  { text: "C++ gives you enough rope to hang yourself, then charges you for the rope in compile time.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 1 },
  // CSS centering: a favour it never grants, on a schedule.
  { text: "CSS centres a div only when it feels like it, which is never, and always at 3am.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 1 },
  // SQL: the query passes and the answer is nothing, politely.
  { text: "SQL said my query was fine, then returned zero rows and a smile.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 1 },
  // Lisp: the punctuation has taken the code hostage.
  { text: "Lisp has so many parentheses that the code looks held hostage by punctuation.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 1 },
  // Mandarin tones: one syllable, four fates.
  { text: "Mandarin has four tones, so 'ma' can mean mother, hemp, horse, or a scolding.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 1 },
  // Latin: the only language that cannot talk back.
  { text: "Latin is a dead language, which is why it is the only one that never argues back.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 1 },
  // Brainfuck: eight commands, no appeals process.
  { text: "Brainfuck has eight commands and zero mercy, like a language designed by a dare.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 1 },
  // Swift: last year's code is already an exhibit.
  { text: "Swift changes its syntax every year, so your old code is a museum piece by Christmas.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 1 },
  // Java verbosity: the flooded angle, kept as a low-scoring control.
  { text: "Java needs seven lines to print hello, because saying it in one would be unprofessional.", onPrompt: 2, funny: 2, original: 1, fit: 1, tight: 1 },
  // Haskell: the type system rebrands the bugs.
  { text: "Haskell programmers don't write bugs; they write monads and call the bugs 'features of the type system'.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 0 },
  // Italian: the hands win the argument.
  { text: "Italian is twenty percent words and eighty percent hand gestures, and the hands do most of the arguing.", onPrompt: 2, funny: 2, original: 2, fit: 1, tight: 0 },
  // PHP: the flooded duct-tape angle, kept as a low-scoring control.
  { text: "PHP is held together by duct tape, deprecated functions, and pure spite.", onPrompt: 2, funny: 2, original: 1, fit: 1, tight: 1 },
  // HTML: the flooded isn't-a-language angle, kept as a low-scoring control.
  { text: "HTML is not a programming language, which is the nicest thing anyone has ever said about it.", onPrompt: 2, funny: 2, original: 1, fit: 1, tight: 1 },
  // Ruby: the flooded foot-shooting angle, kept as a low-scoring control.
  { text: "Ruby lets you do anything, including shooting yourself in the foot, elegantly, with a smile.", onPrompt: 2, funny: 2, original: 1, fit: 1, tight: 1 },
];

function score(c: Scored): number {
  return c.onPrompt + c.funny + c.original + c.fit + c.tight;
}

function gate(text: string): boolean {
  return text.length >= 1 && text.length <= 120 && text.trim().length > 0 && !text.includes("\n");
}

function pick(): { winner: Scored; top: Scored[]; total: number } {
  const valid = CANDIDATES.filter((c) => gate(c.text));
  const scored = [...valid].sort((a, b) => {
    const d = score(b) - score(a);
    if (d !== 0) return d;
    const l = a.text.length - b.text.length;
    if (l !== 0) return l;
    return a.text < b.text ? -1 : a.text > b.text ? 1 : 0;
  });
  return { winner: scored[0], top: scored.slice(0, 5), total: valid.length };
}

const { winner, top, total } = pick();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, winner.text, "utf8");
// Round-trip verification: the written entry must read back byte-identical.
if (readFileSync(entryPath, "utf8") !== winner.text) {
  throw new Error("round-trip verification failed: entry.txt does not match the winner");
}

console.log(`candidates: ${total} valid`);
for (const [i, c] of top.entries()) {
  console.log(`#${i + 1} (${score(c)}/10, ${c.text.length} chars): ${c.text}`);
}
if (process.env.LANG_ROAST_DEBUG === "1") {
  // Full ranked pool, for review: every valid candidate, best first.
  const ranked = [...CANDIDATES.filter((c) => gate(c.text))].sort((a, b) => {
    const d = score(b) - score(a);
    if (d !== 0) return d;
    const l = a.text.length - b.text.length;
    if (l !== 0) return l;
    return a.text < b.text ? -1 : a.text > b.text ? 1 : 0;
  });
  for (const [i, c] of ranked.entries()) {
    console.log(`rank ${i + 1} (${score(c)}/10, ${c.text.length} chars): ${c.text}`);
  }
}
console.log(`winner: ${winner.text}`);
console.log(`chars: ${winner.text.length} score: ${score(winner)}/10`);
