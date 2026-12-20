/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function (s1, s2) {
  const k = s1.length;
  if (k > s2.length) return false;
  // need[ch] = count in s1 minus count in the current window of s2.
  const need = new Array(26).fill(0);
  for (let i = 0; i < k; i++) {
    need[s1.charCodeAt(i) - 97]++;
    need[s2.charCodeAt(i) - 97]--;
  }
  let diff = need.filter((v) => v !== 0).length; // letters whose counts still differ
  if (diff === 0) return true;
  const update = (idx, delta) => {
    if (need[idx] === 0) diff++;
    need[idx] += delta;
    if (need[idx] === 0) diff--;
  };
  for (let i = k; i < s2.length; i++) {
    // Slide by one: s2[i] enters the window, s2[i - k] leaves it.
    update(s2.charCodeAt(i) - 97, -1);
    update(s2.charCodeAt(i - k) - 97, 1);
    if (diff === 0) return true;
  }
  return false;
};

module.exports = { checkInclusion };
