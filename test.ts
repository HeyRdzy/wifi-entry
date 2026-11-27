import { strict as assert } from "node:assert";
import { pickWord, validateWord, WORD } from "./main.ts";

// The pick must be the word the reasoning selects: "gaslighting" —
// the router that says "Connected" while nothing loads.
assert.equal(pickWord(), "gaslighting");
assert.equal(WORD, "gaslighting");

// The gate: 1-20 characters, UTF-8, not only white space, one word.
assert.equal(WORD.length, 11);
validateWord(WORD);
validateWord("a"); // shortest legal word
validateWord("x".repeat(20)); // longest legal word

// Rejections: blank, white space only, too long, more than one word.
assert.throws(() => validateWord(""), /only white space/);
assert.throws(() => validateWord("   "), /only white space/);
assert.throws(() => validateWord("x".repeat(21)), /gate is 1-20/);
assert.throws(() => validateWord("two words"), /single word/);
assert.throws(() => validateWord("gaslighting\n"), /single word/);

console.log("all gate tests passed");
