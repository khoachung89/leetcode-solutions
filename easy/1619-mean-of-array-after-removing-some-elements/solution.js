/**
 * @param {number[]} arr
 * @return {number}
 */
var trimMean = function (arr) {
  const values = [...arr].sort((a, b) => a - b);
  const cut = Math.floor(values.length / 20); // 5% of the length; the length is a multiple of 20
  let sum = 0;
  for (let i = cut; i < values.length - cut; i++) sum += values[i];
  return sum / (values.length - 2 * cut);
};

module.exports = { trimMean };
