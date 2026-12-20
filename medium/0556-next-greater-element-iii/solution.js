/**
 * @param {number} n
 * @return {number}
 */
var nextGreaterElement = function (n) {
  const d = String(n).split("");
  // 1. Rightmost position whose digit is smaller than the digit after it.
  let i = d.length - 2;
  while (i >= 0 && d[i] >= d[i + 1]) i--;
  if (i < 0) return -1; // digits never increase from the right: n is already the largest
  // 2. Swap it with the smallest larger digit to its right (the rightmost one).
  let j = d.length - 1;
  while (d[j] <= d[i]) j--;
  [d[i], d[j]] = [d[j], d[i]];
  // 3. The suffix is non-increasing; reverse it to make it as small as possible.
  for (let lo = i + 1, hi = d.length - 1; lo < hi; lo++, hi--) [d[lo], d[hi]] = [d[hi], d[lo]];
  const result = Number(d.join("")); // at most 10 digits: exact in a double
  return result <= 2147483647 ? result : -1;
};

module.exports = { nextGreaterElement };
