/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
var evenSumSubgraphs = function (nums, edges) {
  const n = nums.length;
  const adj = new Array(n).fill(0); // adj[i]: bitmask of the neighbours of i
  for (const [u, v] of edges) {
    adj[u] |= 1 << v;
    adj[v] |= 1 << u;
  }
  let ones = 0; // bitmask of the nodes whose value is 1
  for (let i = 0; i < n; i++) if (nums[i] === 1) ones |= 1 << i;
  const popcount = (x) => {
    let c = 0;
    while (x) {
      x &= x - 1;
      c++;
    }
    return c;
  };
  let count = 0;
  for (let mask = 1; mask < 1 << n; mask++) {
    if (popcount(mask & ones) % 2 === 1) continue;
    // Flood fill inside mask from its lowest node.
    let reached = mask & -mask;
    let frontier = reached;
    while (frontier) {
      const low = frontier & -frontier;
      frontier ^= low;
      const node = 31 - Math.clz32(low);
      const fresh = adj[node] & mask & ~reached;
      reached |= fresh;
      frontier |= fresh;
    }
    if (reached === mask) count++;
  }
  return count;
};

module.exports = { evenSumSubgraphs };
