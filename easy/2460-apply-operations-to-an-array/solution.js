/**
 * @param {number[]} nums
 * @return {number[]}
 */
var applyOperations = function (nums) {
  const a = nums.slice();
  const n = a.length;
  for (let i = 0; i + 1 < n; i++) {
    if (a[i] === a[i + 1]) {
      a[i] *= 2;
      a[i + 1] = 0;
    }
  }
  const res = new Array(n).fill(0);
  let w = 0; // next slot for a non-zero value
  for (const x of a) if (x !== 0) res[w++] = x;
  return res;
};

module.exports = { applyOperations };
