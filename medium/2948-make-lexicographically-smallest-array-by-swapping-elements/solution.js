/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number[]}
 */
var lexicographicallySmallestArray = function (nums, limit) {
  const n = nums.length;
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => nums[a] - nums[b]);
  const res = new Array(n);
  let start = 0;
  while (start < n) {
    let end = start + 1;
    while (end < n && nums[order[end]] - nums[order[end - 1]] <= limit) end++;
    const group = order.slice(start, end); // indices, by increasing value
    const positions = group.slice().sort((a, b) => a - b);
    for (let t = 0; t < group.length; t++) res[positions[t]] = nums[group[t]];
    start = end;
  }
  return res;
};

module.exports = { lexicographicallySmallestArray };
