/**
 * @param {number[]} nums
 * @return {number[]}
 */
var rearrangeArray = function (nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);
  const values = [...count.keys()].sort((a, b) => a - b);
  const rounds = Math.max(...count.values());
  const ans = [];
  for (let r = 0; r < rounds; r++) {
    for (const v of values) if (count.get(v) > r) ans.push(v);
  }
  return ans;
};

module.exports = { rearrangeArray };
