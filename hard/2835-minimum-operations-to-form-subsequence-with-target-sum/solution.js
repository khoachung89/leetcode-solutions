/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var minOperations = function (nums, target) {
  let sum = 0;
  for (const x of nums) sum += x;
  if (sum < target) return -1;
  const cnt = new Array(64).fill(0);
  for (const x of nums) cnt[Math.round(Math.log2(x))]++;
  let ops = 0;
  for (let i = 0; i < 62; i++) {
    if (Math.floor(target / 2 ** i) % 2 === 1) {
      if (cnt[i] > 0) {
        cnt[i]--;
      } else {
        // Split the smallest larger power down to 2^i (j - i operations).
        let j = i + 1;
        while (cnt[j] === 0) j++;
        ops += j - i;
        cnt[j]--;
        for (let t = i + 1; t < j; t++) cnt[t]++;
        // One 2^i is used, the other stays.
        cnt[i]++;
      }
    }
    // Leftover small powers can pair up to serve higher bits.
    cnt[i + 1] += Math.floor(cnt[i] / 2);
  }
  return ops;
};

module.exports = { minOperations };
