/**
 * @param {number[]} arr
 * @return {number}
 */
var maximumElementAfterDecrementingAndRearranging = function (arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  let cur = 0;
  for (const x of sorted) cur = Math.min(x, cur + 1); // climb by one if this value allows it
  return cur;
};

module.exports = { maximumElementAfterDecrementingAndRearranging };
