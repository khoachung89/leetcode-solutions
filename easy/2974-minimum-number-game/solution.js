/**
 * @param {number[]} nums
 * @return {number[]}
 */
var numberGame = function (nums) {
  const arr = [...nums].sort((a, b) => a - b);
  // each round removes the two smallest; the larger one is appended first
  for (let i = 0; i < arr.length; i += 2) {
    [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
  }
  return arr;
};

module.exports = { numberGame };
