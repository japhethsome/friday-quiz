/**
 * simple question 6
 * Moves all zeros to the end in place,
 * preserving the relative order of non-zero values.
 *
 * Strategy: two-pointer "write head"
 *   - `write` starts at 0 and advances only when a non-zero is placed.
 *   - One left-to-right pass fills all non-zero slots.
 *   - A second pass fills the tail with zeros (no extra array needed).
 *
 * Time  : O(n)  – two linear scans
 * Space : O(1)  – only the `write` index is allocated
 *
 * @param {number[]} stock - modified in place
 * @returns {number[]}
 */
function settleZeros(stock) {
    let write = 0;

    // Pass 1: compact all non-zero values to the front
    for (let read = 0; read < stock.length; read++) {
        if (stock[read] !== 0) {
            stock[write++] = stock[read];
        }
    }

    // Pass 2: fill the remaining tail with zeros
    while (write < stock.length) {
        stock[write++] = 0;
    }

    return stock;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

const cases = [
    { input: [0, 1, 0, 3, 12], expected: [1, 3, 12, 0, 0] },
    { input: [0, 0, 0], expected: [0, 0, 0] },
    { input: [1, 2, 3], expected: [1, 2, 3] },
    { input: [0], expected: [0] },
    { input: [1], expected: [1] },
    { input: [4, 0, 5, 0, 0, 6], expected: [4, 5, 6, 0, 0, 0] },
    { input: [0, 0, 1], expected: [1, 0, 0] },
];

let passed = 0;
for (const { input, expected } of cases) {
    const result = settleZeros(input);
    const ok = JSON.stringify(result) === JSON.stringify(expected);
    console.log(`${ok ? "✅ PASS" : "❌ FAIL"}  →  [${result}]`);
    if (ok) passed++;
}
console.log(`\n${passed}/${cases.length} tests passed`);
