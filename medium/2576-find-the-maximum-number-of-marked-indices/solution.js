/**
 * @param {number[]} nums
 * @return {number}
 */
var maxNumOfMarkedIndices = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  const half = Math.floor(n / 2);
  let i = 0; // next small element waiting for a partner
  for (let j = n - half; j < n; j++) {
    if (i < half && 2 * a[i] <= a[j]) i++;
  }
  return 2 * i;
};

module.exports = { maxNumOfMarkedIndices };
