/**
 * @param {string} s
 * @return {string}
 */
var shortestPalindrome = function (s) {
  const rev = s.split("").reverse().join("");
  const combined = s + "#" + rev; // '#' never appears in s, so a match cannot cross it
  // KMP failure function: fail[i] = longest proper prefix of combined[0..i] that is also its suffix
  const fail = new Array(combined.length).fill(0);
  for (let i = 1; i < combined.length; i++) {
    let k = fail[i - 1];
    while (k > 0 && combined[i] !== combined[k]) k = fail[k - 1];
    if (combined[i] === combined[k]) k++;
    fail[i] = k;
  }
  const keep = fail[combined.length - 1]; // longest palindromic prefix of s
  return rev.slice(0, s.length - keep) + s;
};

module.exports = { shortestPalindrome };
