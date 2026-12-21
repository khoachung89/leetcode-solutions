/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var numberOfSubstrings = function (s, k) {
  const n = s.length;
  const cnt = new Array(26).fill(0);
  let ans = 0, left = 0;
  for (let right = 0; right < n; right++) {
    const c = s.charCodeAt(right) - 97;
    cnt[c]++;
    // Only the letter just added can have reached k.
    while (cnt[c] >= k) {
      ans += n - right; // s[left..right] and every longer end all qualify
      cnt[s.charCodeAt(left) - 97]--;
      left++;
    }
  }
  return ans;
};

module.exports = { numberOfSubstrings };
