/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var beautifulSubsets = function (nums, k) {
  const count = new Map();
  for (const v of nums) count.set(v, (count.get(v) || 0) + 1);
  const groups = new Map();
  for (const [v, c] of count) {
    const key = v % k;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push([v, c]);
  }
  let total = 1;
  for (const items of groups.values()) {
    items.sort((a, b) => a[0] - b[0]);
    let skip = 1;
    let take = 0;
    let prev = null;
    for (const [v, c] of items) {
      const ways = 2 ** c - 1;
      const all = skip + take;
      take = prev !== null && v - prev === k ? skip * ways : all * ways;
      skip = all;
      prev = v;
    }
    total *= skip + take;
  }
  return total - 1;
};

module.exports = { beautifulSubsets };
