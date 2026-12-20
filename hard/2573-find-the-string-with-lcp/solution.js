/**
 * @param {number[][]} lcp
 * @return {string}
 */
function findTheString(lcp) {
  const n = lcp.length;
  const word = new Array(n).fill(-1);
  let letter = 0;
  // Greedy: the first unassigned position gets the smallest unused letter, and every
  // later position j with lcp[i][j] > 0 must share that letter.
  for (let i = 0; i < n; i++) {
    if (word[i] !== -1) continue;
    if (letter === 26) return "";
    for (let j = i; j < n; j++) {
      if (lcp[i][j] > 0) word[j] = letter;
    }
    letter++;
  }
  // Verify: rebuild the LCP table of `word` from the bottom-right corner and compare.
  for (let i = n - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      let expected;
      if (word[i] !== word[j]) expected = 0;
      else if (i === n - 1 || j === n - 1) expected = 1;
      else expected = lcp[i + 1][j + 1] + 1;
      if (lcp[i][j] !== expected) return "";
    }
  }
  return word.map((c) => String.fromCharCode(97 + c)).join("");
}

module.exports = { findTheString };
