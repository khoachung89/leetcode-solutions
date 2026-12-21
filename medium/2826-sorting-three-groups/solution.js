/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumOperations = function (nums) {
  // f[v]: fewest removals so the kept prefix is non-decreasing and ends
  // in group v (or keeps nothing above v), for v = 1, 2, 3.
  let f1 = 0;
  let f2 = 0;
  let f3 = 0;
  for (const x of nums) {
    const n1 = f1 + (x !== 1 ? 1 : 0);
    const n2 = Math.min(f1, f2) + (x !== 2 ? 1 : 0);
    const n3 = Math.min(f1, f2, f3) + (x !== 3 ? 1 : 0);
    f1 = n1;
    f2 = n2;
    f3 = n3;
  }
  return Math.min(f1, f2, f3);
};

module.exports = { minimumOperations };
