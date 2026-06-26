/**
 * simple question 
 * Finds two badge indices whose values sum to target.
 *
 * Strategy: HashMap complement lookup
 *   For each badge[i], the value we need from a previous slot is:
 *     complement = target - badge[i]
 *   If complement is already in the map, we found our pair.
 *   Otherwise, record badge[i] → i and move on.
 *
 * Example  badge = [2, 7, 11, 15], target = 9
 *   i=0  complement = 7   → not in map  → store {2: 0}
 *   i=1  complement = 2   → found at 0  → return [0, 1]  ✅
 *
 * Time : O(n) – single pass
 * Space: O(n) – map stores at most n entries
 *
 * @param {number[]} badge
 * @param {number} target
 * @returns {number[]} [i, j] where i < j, or [-1, -1]
 */
function findPair(badge, target) {
  const seen = new Map(); // value → index

  for (let i = 0; i < badge.length; i++) {
    const complement = target - badge[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(badge[i], i);
  }

  return [-1, -1];
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

const cases = [
  { badge: [2, 7, 11, 15], target: 9, expected: [0, 1] },  // basic
  { badge: [3, 2, 4], target: 6, expected: [1, 2] },  // answer not at start
  { badge: [3, 3], target: 6, expected: [0, 1] },  // duplicate values
  { badge: [1, 5, 3, 8], target: 13, expected: [1, 3] },  // mid-array pair (5+8)
  { badge: [1, 2, 3], target: 99, expected: [-1, -1] },  // no pair
  { badge: [0, 4, 3, 0], target: 0, expected: [0, 3] },  // zeros summing
  { badge: [-3, 4, 3, 90], target: 0, expected: [0, 2] },  // negatives
];

let passed = 0;
for (const { badge, target, expected } of cases) {
  const result = findPair(badge, target);
  const ok = JSON.stringify(result) === JSON.stringify(expected);
  console.log(`${ok ? "✅ PASS" : "❌ FAIL"}  →  [${result}]  (expected [${expected}])`);
  if (ok) passed++;
}
console.log(`\n${passed}/${cases.length} tests passed`);
