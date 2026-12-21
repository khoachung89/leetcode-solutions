/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfGoodPartitions = function (nums) {
  const MOD = 1000000007;
  const last = new Map(); // last index of each value
  nums.forEach((x, i) => last.set(x, i));
  let blocks = 0;
  let reach = 0; // furthest last index seen in the current block
  for (let i = 0; i < nums.length; i++) {
    reach = Math.max(reach, last.get(nums[i]));
    if (i === reach) blocks++; // the block closes here
  }
  // each of the blocks - 1 gaps is either a cut or not
  let ans = 1;
  for (let j = 1; j < blocks; j++) ans = (ans * 2) % MOD;
  return ans;
};

module.exports = { numberOfGoodPartitions };
