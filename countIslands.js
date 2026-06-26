/**
 * interrmediate questio  4
 * Counts distinct islands (groups of 1s connected horizontally/vertically).
 *
 * Strategy: iterative flood-fill (DFS with explicit stack)
 *   Scan every cell. On the first unvisited 1, increment the island counter
 *   and flood-fill: push it onto a stack, then repeatedly pop and "sink"
 *   (set to 0) each neighbour that is also 1. This marks the whole island
 *   visited without a separate boolean grid.
 *
 *   Iterative DFS is preferred over recursive DFS here: a 1000×1000 all-land
 *   grid could push 10^6 frames onto the JS call stack and overflow it.
 *
 * Time : O(rows × cols) – every cell is touched at most twice
 * Space: O(rows × cols) – worst-case stack depth (all land, one island)
 *
 * @param {number[][]} grid  - modified in place (1s are sunk to 0)
 * @returns {number}
 */
function countIslands(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  // Four cardinal directions: [rowDelta, colDelta]
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {

      if (grid[r][c] !== 1) continue; // water or already sunk

      // Found a new island — flood-fill it iteratively
      islands++;
      const stack = [[r, c]];
      grid[r][c] = 0; // sink immediately to avoid duplicate pushes

      while (stack.length) {
        const [row, col] = stack.pop();

        for (const [dr, dc] of dirs) {
          const nr = row + dr;
          const nc = col + dc;

          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
            grid[nr][nc] = 0; // sink before pushing
            stack.push([nr, nc]);
          }
        }
      }
    }
  }

  return islands;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

// Deep-clone a grid so each test gets a fresh copy (flood-fill mutates it)
const clone = g => g.map(r => [...r]);

const cases = [
  {
    grid: [[1, 1, 0, 0],
    [1, 0, 0, 1],
    [0, 0, 1, 1]],
    expected: 2,
    label: "example from problem",
  },
  {
    grid: [[1, 1, 1],
    [1, 1, 1],
    [1, 1, 1]],
    expected: 1,
    label: "all land = one big island",
  },
  {
    grid: [[0, 0, 0],
    [0, 0, 0]],
    expected: 0,
    label: "all water",
  },
  {
    grid: [[1, 0, 1],
    [0, 0, 0],
    [1, 0, 1]],
    expected: 4,
    label: "four corner islands",
  },
  {
    grid: [[1, 0, 0, 1, 0],
    [1, 1, 0, 0, 0],
    [0, 1, 0, 0, 1]],
    expected: 3,
    label: "three disconnected blobs",
  },
  {
    grid: [[1]],
    expected: 1,
    label: "single cell land",
  },
  {
    grid: [[0]],
    expected: 0,
    label: "single cell water",
  },
];

let passed = 0;
for (const { grid, expected, label } of cases) {
  const result = countIslands(clone(grid));
  const ok = result === expected;
  console.log(`${ok ? "✅ PASS" : "❌ FAIL"}  →  ${result}  (expected ${expected})  [${label}]`);
  if (ok) passed++;
}
console.log(`\n${passed}/${cases.length} tests passed`);
