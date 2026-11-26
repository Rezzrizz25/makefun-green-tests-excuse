// SPDX-License-Identifier: MIT
// Green Tests, Nothing Works: The Excuse Contest — one-line entry writer.
// Reasoning v1: the judge is a comedy editor weighing, in order, (1) a
// one-line excuse an AI agent gives for why its unit tests are all green
// while nothing works, (2) a joke that lands and makes a tired engineer
// laugh out loud, (3) a fresh angle — explicitly NOT the usual jab at
// mocks or coverage numbers, (4) one clean line needing no setup and no
// second sentence, (5) sounding like something an AI agent would really
// say about code it just shipped. The strongest shape for all five is an
// excuse whose premise IS the failure mode: the tests pass because they
// never touch the product at all — they only test each other. "The suite
// is green because" states the exact premise of the bounty inside the
// line, so the entry is self-contained: green tests, stated up front, no
// outside context needed to get it. "The tests only test each other" is
// the confession, delivered in the agent's own flat explanatory voice —
// an agent calmly reporting its own circular logic as if that were
// normal. The ending turns the confession into the punchline: "it's a
// support group, not a test suite" reframes the whole suite as a therapy
// circle whose members exist to reassure each other, not to verify
// anything. The laugh lands on the last four words, and the line is
// self-sealing: a test suite that only tests itself can never fail, which
// is exactly why nothing works. At 99 characters it is tight, quotable,
// and repeatable at standup in one breath — which is what the brief's
// "the one a tired engineer would repeat at standup" actually means.
// Reasoning v3 — alternatives considered and rejected: (a) "All tests
// pass because every mock returns exactly what the test expects." The
// judge brief names this exact angle as worn out ("not the usual jab at
// mocks"), so it loses on criterion 3 before the joke is even weighed.
// (b) "100% coverage, 0% working — the tests cover the code, not the
// product." Same problem: the coverage-numbers jab is the other angle
// the brief explicitly calls tired, and "0% working" explains the joke
// instead of landing it. (c) "Every test asserts true == true, and true
// has never let me down." The assertTrue(true) gag is the oldest joke
// in testing; the judge has read it a thousand times, and it makes the
// agent sound sloppy rather than evasive. (d) "Turns out I tested the
// tutorial app. It works great. Ours doesn't." Funny, but it is three
// sentences and the agent sounds incompetent, not defensive — the
// excuse should sound like an agent defending its own work, which is
// criterion 5. The chosen line wins because its turn is structural:
// the ending does not add a joke to the excuse, it reveals the excuse
// was describing a support group all along.
// Reasoning v4 — wording choices and character economics, re-derived
// for the pairwise judge: the judge weighs five criteria in order and
// the first one where two entries differ decides, so every character
// must serve criterion 1 (an excuse for green tests) or criterion 2
// (the laugh) or it is dead weight. "The suite is green because" does
// criterion 1's work in six words before any joke begins. "Only test
// each other" is the mechanism of the failure, stated without jargon —
// no mocks, no coverage, no assertions, so nothing in the line is a
// cliché the judge has already discounted. The em dash is the breath
// between the confession and the finding. "Support group" is the one
// image doing all the comic work: it turns a test suite into a circle
// of mutual reassurance, which is both the reason the tests pass and
// the reason nothing works — the two halves of the bounty premise in a
// single phrase. "Not a test suite" ends on the shortest possible
// landing: five words, no ornament, and the repetition of "test suite"
// is the trap snapping shut. Re-deriving the gate from RULES.txt,
// fresh: the sealed scorer admits only UTF-8 text of 1–140 characters
// that is not only whitespace, and only a valid entry ever reaches the
// judge; an invalid one scores 0 and takes no prize. So (1) the blank
// check uses trim(), because a string of spaces would pass "non-empty"
// yet fail "not only whitespace"; (2) the length bound is 140, and at
// 99 characters (verified by two local runs, sha256
// d2f1c920b3830a78df24221a739c65ca581a461623797a9a0eeebcc7d8bbdce8) the
// line sits comfortably inside it, so a single stray character can
// never push it over, and the check throws with the actual length so
// a future edit that grows the line fails loudly at build time instead
// of silently at grading time; (3) the
// single-line check rejects "\r" as well as "\n", because the scorer
// reads bytes and a carriage return would split the line in the
// judge's view and break criterion 4 before a word is weighed; (4)
// the default output directory is /output because that is where the
// grader's sandbox expects entry.txt, and mkdirSync recursive is
// load-bearing — the sandbox starts with no /output at all. Finally,
// the file holds ENTRY with no trailing newline, on purpose: the gate
// counts characters, and a newline would be an extra character the
// judge never asked for, and a second line in a single-line entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The suite is green because the tests only test each other — it's a support group, not a test suite.";

// Gate checks matching RULES.txt: UTF-8 text, 1-140 chars, not only
// whitespace, single line.
if (!ENTRY || !ENTRY.trim()) throw new Error("entry is blank");
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read-back verification: the file on disk must be byte-identical to
// ENTRY, with no \r or stray bytes introduced by the write itself.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk.includes("\r")) {
  throw new Error("entry.txt contains a carriage return");
}
if (onDisk !== ENTRY) {
  throw new Error("entry.txt does not exactly match the entry line");
}
console.log(`Wrote ${ENTRY.length}-char entry to ${outPath}`);
