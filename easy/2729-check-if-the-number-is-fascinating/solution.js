/**
 * @param {number} n
 * @return {boolean}
 */
var isFascinating = function (n) {
  const joined = `${n}${2 * n}${3 * n}`;
  // nine digits, each of 1..9 exactly once
  return joined.length === 9 && !joined.includes("0") && new Set(joined).size === 9;
};

module.exports = { isFascinating };
