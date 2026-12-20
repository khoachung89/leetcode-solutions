/**
 * @param {string} word
 * @return {number}
 */
var addMinimum = function (word) {
  // A new "abc" block must start whenever the letters stop strictly increasing.
  let blocks = 1;
  for (let i = 1; i < word.length; i++) if (word[i] <= word[i - 1]) blocks++;
  return 3 * blocks - word.length;
};

module.exports = { addMinimum };
