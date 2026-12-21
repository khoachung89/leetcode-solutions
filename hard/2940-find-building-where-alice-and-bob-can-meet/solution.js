/**
 * @param {number[]} heights
 * @param {number[][]} queries
 * @return {number[]}
 */
var leftmostBuildingQueries = function (heights, queries) {
  const n = heights.length;
  const ans = new Array(queries.length).fill(-1);
  const pending = Array.from({ length: n }, () => []); // b -> [needed height, query index]
  queries.forEach(([a, b], qi) => {
    if (a > b) [a, b] = [b, a];
    if (a === b || heights[a] < heights[b]) ans[qi] = b; // Alice walks to Bob's building
    else pending[b].push([heights[a], qi]); // need the first j > b taller than heights[a]
  });
  // Monotonic stack: stack[0] is the farthest index, heights strictly decrease toward the end.
  const stack = [];
  for (let i = n - 1; i >= 0; i--) {
    for (const [need, qi] of pending[i]) {
      // Indexes taller than `need` form a prefix of the stack; take its last one.
      let lo = 0, hi = stack.length - 1, found = -1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (heights[stack[mid]] > need) {
          found = stack[mid];
          lo = mid + 1;
        } else {
          hi = mid - 1;
        }
      }
      ans[qi] = found;
    }
    while (stack.length && heights[stack[stack.length - 1]] <= heights[i]) stack.pop();
    stack.push(i);
  }
  return ans;
};

module.exports = { leftmostBuildingQueries };
