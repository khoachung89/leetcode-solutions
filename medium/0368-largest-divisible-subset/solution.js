/**
 * @param {number[]} nums
 * @return {number[]}
 */
var largestDivisibleSubset = function (nums) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  const size = new Array(n).fill(1); // size[i]: longest divisible chain ending at a[i]
  const prev = new Array(n).fill(-1); // previous index in that chain
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (a[i] % a[j] === 0 && size[j] + 1 > size[i]) {
        size[i] = size[j] + 1;
        prev[i] = j;
      }
    }
    if (size[i] > size[best]) best = i;
  }
  const result = [];
  for (let i = best; i !== -1; i = prev[i]) result.push(a[i]);
  return result.reverse();
};

module.exports = { largestDivisibleSubset };
