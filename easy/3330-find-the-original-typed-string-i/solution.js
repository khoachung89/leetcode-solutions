/**
 * @param {string} word
 * @return {number}
 */
var possibleStringCount = function (word) {
  // Either nothing was over-typed, or one extra press sits at some position
  // that repeats the letter before it.
  let count = 1;
  for (let i = 1; i < word.length; i++) if (word[i] === word[i - 1]) count++;
  return count;
};

module.exports = { possibleStringCount };
