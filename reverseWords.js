/**
 * simple question 2
 * Returns the message with word order reversed.
 * Letters inside each word are unchanged.
 *
 * Strategy: "reverse-reverse" on a character array
 *   1. Reverse the entire char array.
 *   2. Reverse each individual word back to its original letter order.
 *
 * Example:
 *   "the sky is blue"
 *   → reverse all  → "eulb si yks eht"
 *   → reverse words → "blue is sky the"  ✅
 *
 * Time : O(n) – every character is touched a constant number of times
 * Space: O(n) – chars array (strings are immutable in JS; unavoidable)
 *
 * @param {string} message
 * @returns {string}
 */
function reverseWords(message) {
  const chars = message.split("");

  // Helper: reverse chars[lo..hi] in place
  function reverse(lo, hi) {
    while (lo < hi) {
      [chars[lo], chars[hi]] = [chars[hi], chars[lo]];
      lo++;
      hi--;
    }
  }

  // Step 1 – reverse the whole array
  reverse(0, chars.length - 1);

  // Step 2 – reverse each word back to its correct letter order
  let wordStart = 0;
  for (let i = 0; i <= chars.length; i++) {
    if (i === chars.length || chars[i] === " ") {
      reverse(wordStart, i - 1);
      wordStart = i + 1;
    }
  }

  return chars.join("");
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

const cases = [
  { input: "the sky is blue", expected: "blue is sky the" },
  { input: "hello world", expected: "world hello" },
  { input: "a", expected: "a" },
  { input: "one two three four", expected: "four three two one" },
  { input: "status ok", expected: "ok status" },
  { input: "reverse me please", expected: "please me reverse" },
];

let passed = 0;
for (const { input, expected } of cases) {
  const result = reverseWords(input);
  const ok = result === expected;
  console.log(`${ok ? "✅ PASS" : "❌ FAIL"}  →  "${result}"`);
  if (ok) passed++;
}
console.log(`\n${passed}/${cases.length} tests passed`);
