/**
 * @param {number[]} nums
 * @return {number}
 */
var reductionOperations = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  let ops = 0;
  let level = 0; // number of distinct values below a[i]
  for (let i = 1; i < a.length; i++) {
    if (a[i] !== a[i - 1]) level++;
    ops += level; // this element steps down once per smaller distinct value
  }
  return ops;
};

module.exports = { reductionOperations };
