/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countKConstraintSubstrings = function (s, k) {
  const cnt = [0, 0]; // zeros and ones in the window s[left..right]
  let left = 0, total = 0;
  for (let right = 0; right < s.length; right++) {
    cnt[s.charCodeAt(right) - 48]++;
    while (cnt[0] > k && cnt[1] > k) {
      cnt[s.charCodeAt(left) - 48]--;
      left++;
    }
    total += right - left + 1; // every start in left..right is valid
  }
  return total;
};

module.exports = { countKConstraintSubstrings };
