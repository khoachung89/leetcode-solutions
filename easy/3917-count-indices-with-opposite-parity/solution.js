/**
 * @param {number[]} nums
 * @return {number[]}
 */
var countOppositeParity = function (nums) {
  const answer = new Array(nums.length).fill(0);
  const seen = [0, 0]; // how many even / odd values lie to the right
  for (let i = nums.length - 1; i >= 0; i--) {
    const p = nums[i] % 2;
    answer[i] = seen[1 - p];
    seen[p]++;
  }
  return answer;
};

module.exports = { countOppositeParity };
