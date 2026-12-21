/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[][]}
 */
var findMismatchedSegments = function (s1, s2) {
  const res = [];
  const n = s1.length;
  let i = 0;
  while (i < n) {
    if (s1[i] === s2[i]) {
      i++;
      continue;
    }
    let j = i;
    while (j < n && s1[j] !== s2[j]) j++;
    res.push([s1.slice(i, j), s2.slice(i, j)]);
    i = j;
  }
  return res;
};

module.exports = { findMismatchedSegments };
