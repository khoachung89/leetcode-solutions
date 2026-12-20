/**
 * @param {number[]} rains
 * @return {number[]}
 */
var avoidFlood = function (rains) {
  const n = rains.length;
  // nxt[i]: union-find pointer to the first still unused dry day at index >= i
  // (n is a sentinel meaning "none"). Rain days are skipped from the start.
  const nxt = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) nxt[i] = rains[i] === 0 ? i : i + 1;
  nxt[n] = n;
  const find = (i) => {
    let root = i;
    while (nxt[root] !== root) root = nxt[root];
    while (nxt[i] !== root) { // path compression
      const up = nxt[i];
      nxt[i] = root;
      i = up;
    }
    return root;
  };

  const ans = rains.map((r) => (r > 0 ? -1 : 1)); // unused dry days dry lake 1 (harmless)
  const last = new Map(); // lake -> day it last filled
  for (let day = 0; day < n; day++) {
    const lake = rains[day];
    if (lake === 0) continue;
    if (last.has(lake)) {
      // Dry this lake on the earliest free dry day after it filled, before today.
      const d = find(last.get(lake) + 1);
      if (d >= day) return [];
      ans[d] = lake;
      nxt[d] = d + 1; // used: point past it
    }
    last.set(lake, day);
  }
  return ans;
};

module.exports = { avoidFlood };
