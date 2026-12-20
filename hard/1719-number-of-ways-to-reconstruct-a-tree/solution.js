/**
 * @param {number[][]} pairs
 * @return {number}
 */
var checkWays = function (pairs) {
  const adj = new Map(); // node -> every node it is paired with (ancestor or descendant)
  const link = (a, b) => {
    if (!adj.has(a)) adj.set(a, new Set());
    adj.get(a).add(b);
  };
  for (const [a, b] of pairs) {
    link(a, b);
    link(b, a);
  }
  const n = adj.size;
  // The root is related to every other node.
  let root = -1;
  for (const [v, nbrs] of adj) {
    if (nbrs.size === n - 1) {
      root = v;
      break;
    }
  }
  if (root === -1) return 0;
  let ways = 1;
  for (const [v, nbrs] of adj) {
    if (v === root) continue;
    const deg = nbrs.size;
    // The parent is the closest ancestor: the related node with the smallest degree >= deg.
    let parent = -1;
    let parentDeg = Infinity;
    for (const u of nbrs) {
      const d = adj.get(u).size;
      if (d >= deg && d < parentDeg) {
        parent = u;
        parentDeg = d;
      }
    }
    if (parent === -1) return 0;
    // Everything related to v must also be related to its parent.
    const pSet = adj.get(parent);
    for (const u of nbrs) {
      if (u !== parent && !pSet.has(u)) return 0;
    }
    if (parentDeg === deg) ways = 2; // v and its parent could swap places
  }
  return ways;
};

module.exports = { checkWays };
