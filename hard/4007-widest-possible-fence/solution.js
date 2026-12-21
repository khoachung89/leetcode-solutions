/**
 * @param {number[]} planks
 * @return {number}
 */
var maximumWidth = function (planks) {
  // For a height H, single planks of height H count once each, and the remaining
  // planks pair up by value: v with H - v gives min(cnt[v], cnt[H - v]) pairs
  // (cnt[v] / 2 rounded down when v == H - v). These pair groups never share a value,
  // so summing them over all value pairs (u <= v) per sum H gives the best for H.
  const cnt = new Map();
  for (const p of planks) cnt.set(p, (cnt.get(p) || 0) + 1);
  const vals = [...cnt.keys()].sort((x, y) => x - y);
  const pairs = new Map();
  for (let a = 0; a < vals.length; a++) {
    const u = vals[a];
    const cu = cnt.get(u);
    pairs.set(2 * u, (pairs.get(2 * u) || 0) + Math.floor(cu / 2));
    for (let b = a + 1; b < vals.length; b++) {
      const v = vals[b];
      pairs.set(u + v, (pairs.get(u + v) || 0) + Math.min(cu, cnt.get(v)));
    }
  }
  let best = 0;
  for (const c of cnt.values()) best = Math.max(best, c);
  for (const [h, p] of pairs) best = Math.max(best, p + (cnt.get(h) || 0));
  return best;
};

module.exports = { maximumWidth };
