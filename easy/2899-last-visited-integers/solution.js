/**
 * @param {number[]} nums
 * @return {number[]}
 */
var lastVisitedIntegers = function (nums) {
  const seen = []; // positive integers in the order they appear
  const ans = [];
  let k = 0; // length of the current run of -1 values
  for (const x of nums) {
    if (x === -1) {
      k++;
      ans.push(k <= seen.length ? seen[seen.length - k] : -1);
    } else {
      seen.push(x);
      k = 0;
    }
  }
  return ans;
};

module.exports = { lastVisitedIntegers };
