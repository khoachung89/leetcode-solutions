/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var resultArray = function (nums, k) {
  const result = new Array(k).fill(0);
  let ending = new Array(k).fill(0); // subarrays ending here, by product % k
  for (const v of nums) {
    const x = v % k;
    const nxt = new Array(k).fill(0);
    nxt[x] += 1; // the subarray made of x alone
    for (let r = 0; r < k; r++) {
      if (ending[r] > 0) nxt[(r * x) % k] += ending[r];
    }
    ending = nxt;
    for (let r = 0; r < k; r++) result[r] += ending[r];
  }
  return result;
};

module.exports = { resultArray };
