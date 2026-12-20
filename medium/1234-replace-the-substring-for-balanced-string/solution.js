/**
 * @param {string} s
 * @return {number}
 */
var balancedString = function (s) {
  const n = s.length;
  const quota = n / 4;
  const count = { Q: 0, W: 0, E: 0, R: 0 };
  for (const c of s) count[c]++;
  const fits = () => count.Q <= quota && count.W <= quota && count.E <= quota && count.R <= quota;
  if (fits()) return 0; // all counts <= n/4 and summing to n means all equal
  let best = n;
  let left = 0;
  for (let right = 0; right < n; right++) {
    count[s[right]]--; // s[right] joins the window (leaves the outside)
    // the window works when nothing outside it exceeds the quota
    while (left < n && fits()) {
      best = Math.min(best, right - left + 1);
      count[s[left]]++;
      left++;
    }
  }
  return best;
};

module.exports = { balancedString };
