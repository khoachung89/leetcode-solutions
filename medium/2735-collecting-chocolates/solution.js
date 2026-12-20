/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var minCost = function (nums, x) {
  const n = nums.length;
  const bestCost = nums.slice(); // cheapest price seen so far for each type
  let answer = bestCost.reduce((a, b) => a + b, 0); // zero rotations
  for (let k = 1; k < n; k++) {
    let sum = 0;
    for (let i = 0; i < n; i++) {
      // After k rotations, type i can also be bought at index (i + k) % n.
      const price = nums[(i + k) % n];
      if (price < bestCost[i]) bestCost[i] = price;
      sum += bestCost[i];
    }
    answer = Math.min(answer, k * x + sum);
  }
  return answer;
};

module.exports = { minCost };
