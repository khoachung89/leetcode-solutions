/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfSubarrays = function (nums) {
  const vals = []; // strictly decreasing values
  const cnts = []; // how many visible copies of each value
  let total = 0;
  for (const x of nums) {
    while (vals.length && vals[vals.length - 1] < x) {
      vals.pop();
      cnts.pop();
    }
    if (vals.length && vals[vals.length - 1] === x) cnts[cnts.length - 1]++;
    else {
      vals.push(x);
      cnts.push(1);
    }
    total += cnts[cnts.length - 1];
  }
  return total;
};

module.exports = { numberOfSubarrays };
