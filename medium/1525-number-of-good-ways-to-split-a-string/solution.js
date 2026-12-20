/**
 * @param {string} s
 * @return {number}
 */
var numSplits = function (s) {
  const right = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) right[s.charCodeAt(i) - 97]++;
  let rightDistinct = right.filter((k) => k > 0).length;
  const left = new Array(26).fill(false);
  let leftDistinct = 0;
  let ways = 0;
  for (let i = 0; i < s.length - 1; i++) {
    // the split point moves past s[i]
    const k = s.charCodeAt(i) - 97;
    if (!left[k]) {
      left[k] = true;
      leftDistinct++;
    }
    if (--right[k] === 0) rightDistinct--;
    if (leftDistinct === rightDistinct) ways++;
  }
  return ways;
};

module.exports = { numSplits };
