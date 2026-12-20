/**
 * @param {number[]} nums
 * @return {number}
 */
var findNumberOfLIS = function (nums) {
  const n = nums.length;
  const length = new Array(n).fill(1); // longest increasing subsequence ending at i
  const count = new Array(n).fill(1); // how many subsequences reach that length ending at i
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] >= nums[i]) continue;
      if (length[j] + 1 > length[i]) {
        length[i] = length[j] + 1; // a longer chain: start counting again
        count[i] = count[j];
      } else if (length[j] + 1 === length[i]) {
        count[i] += count[j]; // another way to reach the same length
      }
    }
  }
  const best = Math.max(0, ...length);
  let total = 0;
  for (let i = 0; i < n; i++) if (length[i] === best) total += count[i];
  return total;
};

module.exports = { findNumberOfLIS };
