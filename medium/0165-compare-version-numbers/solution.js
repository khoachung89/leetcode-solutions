/**
 * @param {string} version1
 * @param {string} version2
 * @return {number}
 */
var compareVersion = function (version1, version2) {
  let i = 0;
  let j = 0;
  const n1 = version1.length;
  const n2 = version2.length;
  while (i < n1 || j < n2) {
    let a = 0; // a missing revision counts as 0
    while (i < n1 && version1[i] !== ".") a = a * 10 + (version1.charCodeAt(i++) - 48);
    let b = 0;
    while (j < n2 && version2[j] !== ".") b = b * 10 + (version2.charCodeAt(j++) - 48);
    if (a !== b) return a < b ? -1 : 1;
    i++; // skip the dot
    j++;
  }
  return 0;
};

module.exports = { compareVersion };
