/**
 * @param {string} s
 * @return {number}
 */
var maxProduct = function (s) {
  const n = s.length;
  // Manacher (odd lengths): rad[i] = number of k >= 1 with s[i-k+1..i+k-1] a palindrome
  const rad = new Array(n).fill(0);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(rad[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    rad[i] = k;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // pre[i]: longest odd palindrome inside s[0..i]
  const pre = new Array(n).fill(0);
  for (let c = 0; c < n; c++) {
    const e = c + rad[c] - 1;
    pre[e] = Math.max(pre[e], 2 * rad[c] - 1);
  }
  for (let i = n - 2; i >= 0; i--) pre[i] = Math.max(pre[i], pre[i + 1] - 2);
  for (let i = 1; i < n; i++) pre[i] = Math.max(pre[i], pre[i - 1]);

  // suf[i]: longest odd palindrome inside s[i..n-1]
  const suf = new Array(n).fill(0);
  for (let c = 0; c < n; c++) {
    const b = c - rad[c] + 1;
    suf[b] = Math.max(suf[b], 2 * rad[c] - 1);
  }
  for (let i = 1; i < n; i++) suf[i] = Math.max(suf[i], suf[i - 1] - 2);
  for (let i = n - 2; i >= 0; i--) suf[i] = Math.max(suf[i], suf[i + 1]);

  let best = 0;
  for (let i = 0; i + 1 < n; i++) best = Math.max(best, pre[i] * suf[i + 1]);
  return best;
};

module.exports = { maxProduct };
