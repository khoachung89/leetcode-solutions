/**
 * @param {number[]} arr
 * @return {number}
 */
var findSpecialInteger = function (arr) {
  const n = arr.length;
  const step = Math.floor(n / 4);
  // A run longer than n / 4 must cover both i and i + floor(n / 4) for some i.
  for (let i = 0; i + step < n; i++) {
    if (arr[i] === arr[i + step]) return arr[i];
  }
  return arr[0]; // not reached for valid input
};

module.exports = { findSpecialInteger };
