/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var shortestBeautifulSubstring = function (s, k) {
  let best = "";
  let ones = 0;
  let left = 0;
  for (let right = 0; right < s.length; right++) {
    if (s[right] === "1") ones++;
    // drop extra ones, then leading zeros, so the window is minimal
    while (ones > k || (left <= right && s[left] === "0")) {
      if (s[left] === "1") ones--;
      left++;
    }
    if (ones === k) {
      const cand = s.substring(left, right + 1);
      if (best === "" || cand.length < best.length || (cand.length === best.length && cand < best)) {
        best = cand;
      }
    }
  }
  return best;
};

module.exports = { shortestBeautifulSubstring };
