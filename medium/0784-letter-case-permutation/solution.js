/**
 * @param {string} s
 * @return {string[]}
 */
var letterCasePermutation = function (s) {
  // Build the strings prefix by prefix: a digit extends every prefix one way,
  // a letter extends every prefix two ways (lower and upper case).
  let results = [""];
  for (const ch of s) {
    const lower = ch.toLowerCase();
    const upper = ch.toUpperCase();
    const next = [];
    for (const p of results) {
      if (lower !== upper) {
        next.push(p + lower, p + upper);
      } else {
        next.push(p + ch);
      }
    }
    results = next;
  }
  return results;
};

module.exports = { letterCasePermutation };
