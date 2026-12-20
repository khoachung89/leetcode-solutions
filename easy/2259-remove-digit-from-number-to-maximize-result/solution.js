/**
 * @param {string} number
 * @param {character} digit
 * @return {string}
 */
var removeDigit = function (number, digit) {
  let last = -1;
  for (let i = 0; i < number.length; i++) {
    if (number[i] !== digit) continue;
    last = i;
    // Removing it lets a bigger digit move left: best possible gain, take it now.
    if (i + 1 < number.length && number[i + 1] > number[i]) break;
  }
  return number.slice(0, last) + number.slice(last + 1);
};

module.exports = { removeDigit };
