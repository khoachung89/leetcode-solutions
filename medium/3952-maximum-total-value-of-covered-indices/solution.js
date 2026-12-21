/**
 * @param {number[]} nums
 * @param {string} s
 * @return {number}
 */
var maxTotal = function (nums, s) {
  const n = nums.length;
  let total = 0;
  let i = 0;
  while (i < n) {
    if (s[i] !== "1") { i++; continue; }
    let j = i;
    while (j + 1 < n && s[j + 1] === "1") j++;
    // Block of tokens at i..j: each token stays or steps left once.
    const lo = i > 0 ? i - 1 : i;
    let sum = 0, mn = Infinity;
    for (let p = lo; p <= j; p++) { sum += nums[p]; mn = Math.min(mn, nums[p]); }
    total += i > 0 ? sum - mn : sum; // one index of i-1..j stays empty
    i = j + 1;
  }
  return total;
};

module.exports = { maxTotal };
