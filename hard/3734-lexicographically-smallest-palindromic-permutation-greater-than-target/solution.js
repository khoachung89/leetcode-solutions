/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexPalindromicPermutation = function (s, target) {
  const n = s.length;
  const cnt = new Array(26).fill(0);
  for (const ch of s) cnt[ch.charCodeAt(0) - 97]++;
  const odd = [];
  for (let c = 0; c < 26; c++) if (cnt[c] % 2 === 1) odd.push(c);
  if (odd.length > n % 2) return "";
  const mid = odd.length ? String.fromCharCode(odd[0] + 97) : "";
  const half = cnt.map((c) => Math.floor(c / 2));
  const h = Math.floor(n / 2);
  const build = (first) => first + mid + first.split("").reverse().join("");

  // how long a prefix of target the half can copy
  let avail = half.slice();
  let p = 0;
  while (p < h && avail[target.charCodeAt(p) - 97] > 0) {
    avail[target.charCodeAt(p) - 97]--;
    p++;
  }
  if (p === h) {
    const cand = build(target.slice(0, h));
    if (cand > target) return cand;
  }
  // first difference at position i < h with a larger letter there
  for (let i = Math.min(p, h - 1); i >= 0; i--) {
    avail = half.slice();
    for (let j = 0; j < i; j++) avail[target.charCodeAt(j) - 97]--;
    const t = target.charCodeAt(i) - 97;
    for (let c = t + 1; c < 26; c++) {
      if (avail[c] > 0) {
        avail[c]--;
        let rest = "";
        for (let x = 0; x < 26; x++) rest += String.fromCharCode(x + 97).repeat(avail[x]);
        return build(target.slice(0, i) + String.fromCharCode(c + 97) + rest);
      }
    }
  }
  return "";
};

module.exports = { lexPalindromicPermutation };
