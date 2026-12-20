/**
 * @param {number[]} nums
 * @return {number}
 */
var deleteAndEarn = function (nums) {
  let m = 0;
  for (const x of nums) m = Math.max(m, x);
  const points = new Array(m + 1).fill(0); // points[v] = total gained by taking every v
  for (const x of nums) points[x] += x;
  let take = 0, skip = 0; // best totals with value v taken / not taken
  for (let v = 0; v <= m; v++) {
    [take, skip] = [skip + points[v], Math.max(take, skip)];
  }
  return Math.max(take, skip);
};

module.exports = { deleteAndEarn };
