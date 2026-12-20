/**
 * @param {string[]} words
 * @return {string[]}
 */
var removeAnagrams = function (words) {
  const result = [];
  let prevKey = null;
  for (const w of words) {
    const key = w.split("").sort().join(""); // anagrams share the same sorted letters
    // A word is removed exactly when it is an anagram of the last kept word.
    if (key !== prevKey) {
      result.push(w);
      prevKey = key;
    }
  }
  return result;
};

module.exports = { removeAnagrams };
