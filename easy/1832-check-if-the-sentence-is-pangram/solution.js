/**
 * @param {string} sentence
 * @return {boolean}
 */
var checkIfPangram = function (sentence) {
  let seen = 0;
  for (let i = 0; i < sentence.length; i++) {
    seen |= 1 << (sentence.charCodeAt(i) - 97); // one bit per letter
  }
  return seen === (1 << 26) - 1;
};

module.exports = { checkIfPangram };
