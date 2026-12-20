/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function (haystack, needle) {
  const m = needle.length;
  // lps[i]: length of the longest proper prefix of needle[0..i] that is also its suffix
  const lps = new Array(m).fill(0);
  for (let i = 1, k = 0; i < m; i++) {
    while (k > 0 && needle[i] !== needle[k]) k = lps[k - 1];
    if (needle[i] === needle[k]) k++;
    lps[i] = k;
  }
  // scan the haystack, k = how many needle chars currently match
  for (let i = 0, k = 0; i < haystack.length; i++) {
    while (k > 0 && haystack[i] !== needle[k]) k = lps[k - 1];
    if (haystack[i] === needle[k]) k++;
    if (k === m) return i - m + 1;
  }
  return -1;
};

module.exports = { strStr };
