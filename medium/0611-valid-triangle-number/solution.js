/**
 * @param {number[]} nums
 * @return {number}
 */
var triangleNumber = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  let count = 0;
  // Fix the largest side a[k]; count pairs i < j < k with a[i] + a[j] > a[k].
  for (let k = a.length - 1; k >= 2; k--) {
    let i = 0;
    let j = k - 1;
    while (i < j) {
      if (a[i] + a[j] > a[k]) {
        count += j - i; // every i' in [i, j) also works with this j
        j--;
      } else {
        i++;
      }
    }
  }
  return count;
};

module.exports = { triangleNumber };
