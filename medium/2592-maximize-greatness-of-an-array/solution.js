/**
 * @param {number[]} nums
 * @return {number}
 */
var maximizeGreatness = function (nums) {
  const arr = [...nums].sort((a, b) => a - b);
  let matched = 0;
  for (const x of arr) {
    if (x > arr[matched]) matched++;
  }
  return matched;
};

module.exports = { maximizeGreatness };
