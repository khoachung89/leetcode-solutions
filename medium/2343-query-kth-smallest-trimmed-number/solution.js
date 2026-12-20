/**
 * @param {string[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var smallestTrimmedNumbers = function (nums, queries) {
  const n = nums.length, len = nums[0].length;
  let order = Array.from({ length: n }, (_, i) => i);
  // orders[t]: indices sorted by their last t digits, ties by index
  const orders = [order];
  for (let pos = len - 1; pos >= 0; pos--) {
    const buckets = Array.from({ length: 10 }, () => []);
    for (const i of order) buckets[nums[i].charCodeAt(pos) - 48].push(i); // stable pass
    order = buckets.flat();
    orders.push(order);
  }
  return queries.map(([k, trim]) => orders[trim][k - 1]);
};

module.exports = { smallestTrimmedNumbers };
