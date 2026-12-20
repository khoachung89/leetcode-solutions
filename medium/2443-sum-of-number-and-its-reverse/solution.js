/**
 * @param {number} num
 * @return {boolean}
 */
var sumOfNumberAndReverse = function (num) {
  // A valid k satisfies k + reverse(k) = num; checking every k from
  // floor(num / 2) up to num covers all of them (see solution.md).
  for (let k = Math.floor(num / 2); k <= num; k++) {
    let r = 0;
    let x = k;
    while (x > 0) {
      r = r * 10 + (x % 10);
      x = Math.floor(x / 10);
    }
    if (k + r === num) return true;
  }
  return false;
};

module.exports = { sumOfNumberAndReverse };
