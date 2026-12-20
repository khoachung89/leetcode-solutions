/**
 * @param {string[]} words
 * @return {number}
 */
var minimizeConcatenatedLength = function (words) {
  const INF = Number.MAX_SAFE_INTEGER;
  // dp[a * 26 + b]: shortest built string that starts with letter a and ends with letter b
  let dp = new Array(676).fill(INF);
  const w0 = words[0];
  dp[(w0.charCodeAt(0) - 97) * 26 + (w0.charCodeAt(w0.length - 1) - 97)] = w0.length;
  for (let i = 1; i < words.length; i++) {
    const w = words[i];
    const f = w.charCodeAt(0) - 97, l = w.charCodeAt(w.length - 1) - 97, n = w.length;
    const nxt = new Array(676).fill(INF);
    for (let a = 0; a < 26; a++) {
      for (let b = 0; b < 26; b++) {
        const cur = dp[a * 26 + b];
        if (cur === INF) continue;
        let v = cur + n - (b === f ? 1 : 0); // current + w
        if (v < nxt[a * 26 + l]) nxt[a * 26 + l] = v;
        v = cur + n - (l === a ? 1 : 0); // w + current
        if (v < nxt[f * 26 + b]) nxt[f * 26 + b] = v;
      }
    }
    dp = nxt;
  }
  return Math.min(...dp);
};

module.exports = { minimizeConcatenatedLength };
