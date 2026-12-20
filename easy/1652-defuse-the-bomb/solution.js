/**
 * @param {number[]} code
 * @param {number} k
 * @return {number[]}
 */
var decrypt = function (code, k) {
  const n = code.length;
  const res = new Array(n).fill(0);
  if (k === 0) return res;
  // window [start, end] relative to index 0, taken circularly
  let start = k > 0 ? 1 : n + k;
  let end = k > 0 ? k : n - 1;
  let window = 0;
  for (let j = start; j <= end; j++) window += code[j % n];
  for (let i = 0; i < n; i++) {
    res[i] = window;
    window -= code[start % n];
    start++;
    end++;
    window += code[end % n];
  }
  return res;
};

module.exports = { decrypt };
