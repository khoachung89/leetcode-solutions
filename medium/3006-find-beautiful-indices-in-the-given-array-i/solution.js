/**
 * @param {string} s
 * @param {string} a
 * @param {string} b
 * @param {number} k
 * @return {number[]}
 */
var beautifulIndices = function (s, a, b, k) {
  // KMP: start indexes of pat in text, in increasing order
  const occurrences = (text, pat) => {
    const fail = new Array(pat.length).fill(0);
    for (let i = 1, j = 0; i < pat.length; i++) {
      while (j && pat[i] !== pat[j]) j = fail[j - 1];
      if (pat[i] === pat[j]) j++;
      fail[i] = j;
    }
    const res = [];
    for (let i = 0, j = 0; i < text.length; i++) {
      while (j && text[i] !== pat[j]) j = fail[j - 1];
      if (text[i] === pat[j]) j++;
      if (j === pat.length) {
        res.push(i - pat.length + 1);
        j = fail[j - 1];
      }
    }
    return res;
  };
  const A = occurrences(s, a), B = occurrences(s, b);
  const res = [];
  let p = 0;
  for (const i of A) {
    // skip b-matches too far to the left of i; they are too far for later i as well
    while (p < B.length && B[p] < i - k) p++;
    if (p < B.length && B[p] <= i + k) res.push(i);
  }
  return res;
};

module.exports = { beautifulIndices };
