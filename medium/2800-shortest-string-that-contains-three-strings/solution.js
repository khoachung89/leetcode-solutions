/**
 * @param {string} a
 * @param {string} b
 * @param {string} c
 * @return {string}
 */
var minimumString = function (a, b, c) {
  // Shortest string that starts with s and contains t.
  const merge = (s, t) => {
    if (s.includes(t)) return s;
    for (let k = Math.min(s.length, t.length); k > 0; k--) {
      if (s.endsWith(t.slice(0, k))) return s + t.slice(k);
    }
    return s + t;
  };
  const orders = [
    [a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a],
  ];
  let best = null;
  for (const [x, y, z] of orders) {
    const cand = merge(merge(x, y), z);
    if (
      best === null ||
      cand.length < best.length ||
      (cand.length === best.length && cand < best)
    ) {
      best = cand;
    }
  }
  return best;
};

module.exports = { minimumString };
