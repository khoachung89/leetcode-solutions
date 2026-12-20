/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimalKSum = function (nums, k) {
  // Start from 1..k. Each taken value inside the current window [1, top]
  // must be swapped out for the next free number, top + 1.
  // The answer stays below about 5.1e15, inside the safe integer range.
  const values = [...new Set(nums)].sort((a, b) => a - b);
  // Halve the even factor first so k * (k + 1) never leaves exact range.
  let total = k % 2 === 0 ? (k / 2) * (k + 1) : k * ((k + 1) / 2);
  let top = k;
  for (const x of values) {
    if (x > top) break;
    total += top + 1 - x;
    top++;
  }
  return total;
};

module.exports = { minimalKSum };
