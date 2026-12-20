/**
 * @param {string[]} words
 * @return {string}
 */
var shortestSuperstring = function (words) {
  // A word inside another word comes for free; drop it (and duplicates).
  words = words.filter((w, i) => !words.some((v, j) => j !== i && v.includes(w) && (w !== v || j < i)));
  const n = words.length;
  const overlap = (a, b) => {
    // longest suffix of a that is a prefix of b
    for (let k = Math.min(a.length, b.length) - 1; k > 0; k--) if (a.endsWith(b.slice(0, k))) return k;
    return 0;
  };
  const ov = words.map((a) => words.map((b) => overlap(a, b)));
  // dp[mask][i]: most letters saved by overlaps over an order of the words in mask ending with i
  const full = (1 << n) - 1;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(-1));
  const parent = Array.from({ length: 1 << n }, () => new Array(n).fill(-1));
  for (let i = 0; i < n; i++) dp[1 << i][i] = 0;
  for (let mask = 1; mask <= full; mask++) {
    for (let i = 0; i < n; i++) {
      if (dp[mask][i] < 0) continue;
      for (let j = 0; j < n; j++) {
        if ((mask >> j) & 1) continue;
        const nxt = mask | (1 << j);
        const val = dp[mask][i] + ov[i][j];
        if (val > dp[nxt][j]) {
          dp[nxt][j] = val;
          parent[nxt][j] = i;
        }
      }
    }
  }
  // walk the parents back from the best last word
  let last = 0;
  for (let i = 1; i < n; i++) if (dp[full][i] > dp[full][last]) last = i;
  const order = [];
  let mask = full;
  while (last !== -1) {
    order.push(last);
    const prev = parent[mask][last];
    mask ^= 1 << last;
    last = prev;
  }
  order.reverse();
  let res = words[order[0]];
  for (let k = 1; k < order.length; k++) res += words[order[k]].slice(ov[order[k - 1]][order[k]]);
  return res;
};

module.exports = { shortestSuperstring };
