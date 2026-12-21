/**
 * @param {string} s1
 * @param {string} s2
 * @param {string} s3
 * @return {number}
 */
var findMinimumOperations = function (s1, s2, s3) {
  // Deleting from the right keeps only prefixes, so the strings can only
  // meet on a common prefix; keep the longest one.
  const m = Math.min(s1.length, s2.length, s3.length);
  let k = 0;
  while (k < m && s1[k] === s2[k] && s2[k] === s3[k]) k++;
  if (k === 0) return -1; // the strings may not become empty
  return s1.length + s2.length + s3.length - 3 * k;
};

module.exports = { findMinimumOperations };
