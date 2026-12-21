/**
 * @param {number[]} nums
 * @return {number}
 */
var countStaircase = function (nums) {
  const n = nums.length;
  let ans = 0;
  for (let left = 0; left < n; left++) {
    const count = new Map(); // value -> occurrences in nums[left..right]
    const rank = new Map(); // value -> order of first appearance (1-based)
    let good = 0; // distinct values whose count equals their rank
    for (let right = left; right < n; right++) {
      const v = nums[right];
      if (!rank.has(v)) {
        rank.set(v, rank.size + 1);
        count.set(v, 0);
      }
      const r = rank.get(v);
      let c = count.get(v);
      if (c === r) good--;
      c++;
      count.set(v, c);
      if (c === r) good++;
      if (good === rank.size) ans++;
    }
  }
  return ans;
};

module.exports = { countStaircase };
