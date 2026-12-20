/**
 * @param {number} num
 * @return {number}
 */
var countDigits = function (num) {
  let count = 0;
  for (let x = num; x > 0; x = Math.floor(x / 10)) {
    if (num % (x % 10) === 0) count++;
  }
  return count;
};

module.exports = { countDigits };
