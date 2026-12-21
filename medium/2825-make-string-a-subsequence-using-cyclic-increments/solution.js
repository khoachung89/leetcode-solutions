/**
 * @param {string} str1
 * @param {string} str2
 * @return {boolean}
 */
var canMakeSubsequence = function (str1, str2) {
  let j = 0;
  const m = str2.length;
  for (let i = 0; i < str1.length && j < m; i++) {
    const c = str1.charCodeAt(i) - 97;
    const want = str2.charCodeAt(j) - 97;
    // Match as is, or after one cyclic increment ('z' becomes 'a').
    if (c === want || (c + 1) % 26 === want) j++;
  }
  return j === m;
};

module.exports = { canMakeSubsequence };
