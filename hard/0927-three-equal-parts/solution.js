/**
 * @param {number[]} arr
 * @return {number[]}
 */
var threeEqualParts = function (arr) {
  const n = arr.length;
  let ones = 0;
  for (const v of arr) ones += v;
  if (ones % 3 !== 0) return [-1, -1];
  if (ones === 0) return [0, n - 1]; // every part is zero
  const k = ones / 3;
  // starts of the three parts' significant bits: the 1st, (k+1)th and (2k+1)th '1'
  const starts = [];
  let seen = 0;
  for (let i = 0; i < n; i++) {
    if (arr[i] === 1) {
      if (seen === 0 || seen === k || seen === 2 * k) starts.push(i);
      seen++;
    }
  }
  let [p1, p2, p3] = starts;
  // The third part runs to the end, so it fixes the pattern (trailing zeros too).
  while (p3 < n && arr[p1] === arr[p2] && arr[p2] === arr[p3]) {
    p1++;
    p2++;
    p3++;
  }
  return p3 === n ? [p1 - 1, p2] : [-1, -1];
};

module.exports = { threeEqualParts };
