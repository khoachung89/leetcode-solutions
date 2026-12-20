/**
 * @param {number[]} arr
 * @return {number[]}
 */
var arrayRankTransform = function (arr) {
  const distinct = [...new Set(arr)].sort((a, b) => a - b);
  const rank = new Map();
  distinct.forEach((v, i) => rank.set(v, i + 1));
  return arr.map((v) => rank.get(v));
};

module.exports = { arrayRankTransform };
