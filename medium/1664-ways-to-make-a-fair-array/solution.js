/**
 * @param {number[]} nums
 * @return {number}
 */
var waysToMakeFair = function (nums) {
  let evenTotal = 0, oddTotal = 0;
  nums.forEach((v, i) => { if (i % 2 === 0) evenTotal += v; else oddTotal += v; });
  let leftEven = 0, leftOdd = 0; // sums of indices before i
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    // Elements after i shift left by one, so their parity flips.
    const rightEven = evenTotal - leftEven - (i % 2 === 0 ? v : 0);
    const rightOdd = oddTotal - leftOdd - (i % 2 === 1 ? v : 0);
    if (leftEven + rightOdd === leftOdd + rightEven) count++;
    if (i % 2 === 0) leftEven += v; else leftOdd += v;
  }
  return count;
};

module.exports = { waysToMakeFair };
