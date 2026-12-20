/**
 * @param {number[]} machines
 * @return {number}
 */
var findMinMoves = function (machines) {
  const n = machines.length;
  const total = machines.reduce((a, b) => a + b, 0);
  if (total % n !== 0) return -1;
  const avg = total / n;
  let ans = 0;
  let flow = 0; // dresses that must cross the boundary to the right of machine i
  for (const m of machines) {
    const diff = m - avg;
    flow += diff;
    // A boundary passes one dress per move; a machine gives at most one per move.
    ans = Math.max(ans, Math.abs(flow), diff);
  }
  return ans;
};

module.exports = { findMinMoves };
