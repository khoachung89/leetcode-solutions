/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[][]}
 */
var substringXorQueries = function (s, queries) {
  // best: value -> [left, right] of the shortest (then leftmost) substring with that value.
  const best = new Map();
  const n = s.length;
  for (let i = 0; i < n; i++) {
    if (s[i] === "0") {
      if (!best.has(0)) best.set(0, [i, i]); // longer substrings starting with 0 are never shortest
      continue;
    }
    let val = 0;
    for (let j = i; j < Math.min(n, i + 30); j++) { // values stay below 2^30
      val = val * 2 + (s.charCodeAt(j) - 48);
      const cur = best.get(val);
      if (cur === undefined || cur[1] - cur[0] > j - i) best.set(val, [i, j]);
    }
  }
  return queries.map(([a, b]) => {
    const hit = best.get((a ^ b) >>> 0);
    return hit ? [hit[0], hit[1]] : [-1, -1];
  });
};

module.exports = { substringXorQueries };
