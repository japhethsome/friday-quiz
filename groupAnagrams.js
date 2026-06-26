/**
 * imtermeediate question 3
 * Groups words that are anagrams of one another.
 *
 * Strategy: sorted-character canonical key
 *   Two words are anagrams iff sorting their characters yields the same string.
 *   Use that sorted string as a HashMap key and bucket each word into its group.
 *
 * Example:
 *   "eat" → sort → "aet"  ─┐
 *   "tea" → sort → "aet"  ─┤ same key → same bucket
 *   "ate" → sort → "aet"  ─┘
 *   "tan" → sort → "ant"  ─┐ same key → same bucket
 *   "nat" → sort → "ant"  ─┘
 *   "bat" → sort → "abt"    own bucket
 *
 * Time : O(n · k log k)  n = number of words, k = max word length
 * Space: O(n · k)        map stores every character once
 *
 * @param {string[]} words
 * @returns {string[][]}
 */
function groupAnagrams(words) {
  const map = new Map(); // canonical key → [word, ...]

  for (const word of words) {
    const key = word.split("").sort().join("");

    if (!map.has(key)) map.set(key, []);
    map.get(key).push(word);
  }

  return [...map.values()];
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

/** Sort groups and words within groups so comparison is order-independent. */
function normalize(groups) {
  return groups
    .map(g => [...g].sort())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(g => g.join(","))
    .join("|");
}

const cases = [
  {
    input: ["eat", "tea", "tan", "ate", "nat", "bat"],
    expected: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
  },
  {
    input: [""],
    expected: [[""]],
  },
  {
    input: ["a"],
    expected: [["a"]],
  },
  {
    input: ["abc", "bca", "cab", "xyz", "zyx"],
    expected: [["abc", "bca", "cab"], ["xyz", "zyx"]],
  },
  {
    input: ["no", "on", "yes"],
    expected: [["no", "on"], ["yes"]],
  },
  {
    input: ["ab", "ba", "ab"],
    expected: [["ab", "ba", "ab"]],          // duplicates stay in same bucket
  },
];

let passed = 0;
for (const { input, expected } of cases) {
  const result = groupAnagrams(input);
  const ok = normalize(result) === normalize(expected);
  const preview = result.map(g => `[${g}]`).join(", ");
  console.log(`${ok ? "✅ PASS" : "❌ FAIL"}  →  [${preview}]`);
  if (ok) passed++;
}
console.log(`\n${passed}/${cases.length} tests passed`);
