/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexGreaterPermutation = function (s, target) {
  const n = s.length;
  const cnt = new Array(26).fill(0);
  for (const c of s) cnt[c.charCodeAt(0) - 97]++;
  // longest prefix of target that the letters of s can spell
  let p = 0;
  while (p < n && cnt[target.charCodeAt(p) - 97] > 0) {
    cnt[target.charCodeAt(p) - 97]--;
    p++;
  }
  // try to keep target[:i] and put a bigger letter at i, longest i first
  for (let i = Math.min(p, n - 1); i >= 0; i--) {
    const t = target.charCodeAt(i) - 97;
    if (i < p) cnt[t]++; // give back target[i]; cnt now holds what is left after target[:i]
    for (let c = t + 1; c < 26; c++) {
      if (cnt[c] > 0) {
        cnt[c]--;
        let rest = "";
        for (let x = 0; x < 26; x++) rest += String.fromCharCode(97 + x).repeat(cnt[x]);
        return target.slice(0, i) + String.fromCharCode(97 + c) + rest;
      }
    }
  }
  return "";
};

module.exports = { lexGreaterPermutation };
