/**
 * @param {number[]} edges
 * @return {number}
 */
var longestCycle = function (edges) {
  const n = edges.length;
  const stamp = new Array(n).fill(0); // global visit time, 0 = never visited
  let time = 1;
  let best = -1;
  for (let start = 0; start < n; start++) {
    if (stamp[start]) continue;
    const first = time; // every node of this walk gets a stamp >= first
    let u = start;
    while (u !== -1 && stamp[u] === 0) {
      stamp[u] = time++;
      u = edges[u];
    }
    // Reached a node stamped during this same walk: that is a new cycle.
    if (u !== -1 && stamp[u] >= first) best = Math.max(best, time - stamp[u]);
  }
  return best;
};

module.exports = { longestCycle };
