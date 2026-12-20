/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canThreePartsEqualSum = function (arr) {
  const total = arr.reduce((a, b) => a + b, 0);
  if (total % 3 !== 0) return false;
  const target = total / 3;
  let parts = 0, running = 0;
  for (let i = 0; i < arr.length - 1; i++) { // the last part must keep at least one element
    running += arr[i];
    if (running === target) {
      parts++;
      running = 0;
      if (parts === 2) return true; // the rest sums to target automatically
    }
  }
  return false;
};

module.exports = { canThreePartsEqualSum };
