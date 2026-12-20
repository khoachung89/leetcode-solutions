/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findPrefixScore = function (nums) {
  const ans = [];
  let best = 0;
  let total = 0; // at most 2e14, exact in a double
  for (const x of nums) {
    best = Math.max(best, x); // max of the prefix so far
    total += x + best; // conversion value of x, added to the running score
    ans.push(total);
  }
  return ans;
};

module.exports = { findPrefixScore };
