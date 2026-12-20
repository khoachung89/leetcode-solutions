/**
 * @param {number} left
 * @param {number} right
 * @return {number[]}
 */
var selfDividingNumbers = function (left, right) {
  const ok = (x) => {
    for (let y = x; y > 0; y = Math.floor(y / 10)) {
      const d = y % 10;
      if (d === 0 || x % d !== 0) return false;
    }
    return true;
  };
  const result = [];
  for (let x = left; x <= right; x++) if (ok(x)) result.push(x);
  return result;
};

module.exports = { selfDividingNumbers };
