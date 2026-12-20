/**
 * @param {number[]} nums
 * @return {number}
 */
var sumImbalanceNumbers = function (nums) {
  const n = nums.length;
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const seen = new Uint8Array(n + 2); // values are in 1..n
    let groups = 0; // runs of consecutive values present in nums[i..j]
    for (let j = i; j < n; j++) {
      const x = nums[j];
      if (!seen[x]) {
        seen[x] = 1;
        groups++;
        if (seen[x - 1]) groups--;
        if (seen[x + 1]) groups--;
      }
      ans += groups - 1;
    }
  }
  return ans;
};

module.exports = { sumImbalanceNumbers };
