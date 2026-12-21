/**
 * @param {string} s
 * @param {string} p
 * @return {number}
 */
var shortestMatchingSubstring = function (s, p) {
  const [a, b, c] = p.split("*");
  const n = s.length;

  // Start indexes of t in s, found with the KMP prefix function.
  const occurrences = (t) => {
    if (t.length === 0) return Array.from({ length: n + 1 }, (_, i) => i);
    const text = t + "#" + s;
    const pi = new Array(text.length).fill(0);
    const res = [];
    for (let i = 1; i < text.length; i++) {
      let k = pi[i - 1];
      while (k > 0 && text[i] !== text[k]) k = pi[k - 1];
      if (text[i] === text[k]) k++;
      pi[i] = k;
      if (k === t.length) res.push(i - 2 * t.length);
    }
    return res;
  };

  const A = occurrences(a), B = occurrences(b), C = occurrences(c);
  let best = -1;
  let ia = -1; // last usable index in A
  let ic = 0;  // first usable index in C
  for (const j of B) {
    while (ia + 1 < A.length && A[ia + 1] + a.length <= j) ia++;
    while (ic < C.length && C[ic] < j + b.length) ic++;
    if (ia < 0 || ic === C.length) continue;
    const len = C[ic] + c.length - A[ia];
    if (best === -1 || len < best) best = len;
  }
  return best;
};

module.exports = { shortestMatchingSubstring };
