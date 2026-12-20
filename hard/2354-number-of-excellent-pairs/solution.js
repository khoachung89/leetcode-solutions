/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countExcellentPairs = function (nums, k) {
  // popcount(a | b) + popcount(a & b) === popcount(a) + popcount(b)
  const cnt = new Array(32).fill(0);
  for (const x of new Set(nums)) {
    let bits = 0;
    for (let v = x; v > 0; v &= v - 1) bits++;
    cnt[bits]++;
  }
  let total = 0; // up to 1e10, still exact in a double
  for (let i = 0; i < 32; i++) {
    if (cnt[i] === 0) continue;
    for (let j = 0; j < 32; j++) {
      if (i + j >= k) total += cnt[i] * cnt[j];
    }
  }
  return total;
};

module.exports = { countExcellentPairs };
