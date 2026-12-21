/**
 * @param {number[]} nums
 * @return {number}
 */
var maxOperations = function (nums) {
  const n = nums.length;
  const best = (score) => {
    // prev[l] = most operations on the block of length L - 2 starting at l
    // (only lengths with n's parity are ever reached)
    let prev = new Int32Array(n + 1);
    for (let len = (n % 2) + 2; len <= n; len += 2) {
      const cur = new Int32Array(n - len + 1);
      for (let l = 0; l + len <= n; l++) {
        const r = l + len - 1;
        let v = 0;
        if (nums[l] + nums[l + 1] === score) v = 1 + prev[l + 2];
        if (nums[r - 1] + nums[r] === score) v = Math.max(v, 1 + prev[l]);
        if (nums[l] + nums[r] === score) v = Math.max(v, 1 + prev[l + 1]);
        cur[l] = v;
      }
      prev = cur;
    }
    return prev[0];
  };
  return Math.max(best(nums[0] + nums[1]), best(nums[n - 2] + nums[n - 1]), best(nums[0] + nums[n - 1]));
};

module.exports = { maxOperations };
