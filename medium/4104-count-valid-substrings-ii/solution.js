/**
 * @param {string} s
 * @return {number}
 */
var countValidSubstrings = function (s) {
  let lastA = -1; // latest 'a' so far
  let ab = -1; // largest l such that s[l..r] holds "ab" as a subsequence
  let abc = -1; // largest l such that s[l..r] holds "abc" as a subsequence
  let total = 0;
  for (let r = 0; r < s.length; r++) {
    const ch = s[r];
    if (ch === "a") lastA = r;
    else if (ch === "b") ab = lastA;
    else abc = ab;
    total += r - abc; // starts abc+1 .. r avoid the subsequence
  }
  return total;
};

module.exports = { countValidSubstrings };
