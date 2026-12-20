/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var findMatrix = function (nums) {
  const count = new Map(); // value -> how many copies were placed so far
  const rows = [];
  for (const x of nums) {
    const k = count.get(x) || 0; // the k-th copy of x goes to row k
    if (k === rows.length) rows.push([]);
    rows[k].push(x);
    count.set(x, k + 1);
  }
  return rows;
};

module.exports = { findMatrix };
