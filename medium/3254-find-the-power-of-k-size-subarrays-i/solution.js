/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var resultsArray = function (nums, k) {
  // run = length of the run of +1 steps that ends at index i
  const res = [];
  let run = 0;
  for (let i = 0; i < nums.length; i++) {
    run = i > 0 && nums[i] === nums[i - 1] + 1 ? run + 1 : 1;
    if (i >= k - 1) res.push(run >= k ? nums[i] : -1);
  }
  return res;
};

module.exports = { resultsArray };
