/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var sumEvenAfterQueries = function (nums, queries) {
  const a = nums.slice(); // work on a copy
  let even = 0;
  for (const x of a) if (x % 2 === 0) even += x;
  const res = [];
  for (const [val, idx] of queries) {
    if (a[idx] % 2 === 0) even -= a[idx]; // old value leaves the sum
    a[idx] += val;
    if (a[idx] % 2 === 0) even += a[idx]; // new value joins the sum
    res.push(even);
  }
  return res;
};

module.exports = { sumEvenAfterQueries };
