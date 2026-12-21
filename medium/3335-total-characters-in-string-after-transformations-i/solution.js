/**
 * @param {string} s
 * @param {number} t
 * @return {number}
 */
var lengthAfterTransformations = function (s, t) {
  const MOD = 1000000007;
  let cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  for (let step = 0; step < t; step++) {
    const nxt = new Array(26).fill(0);
    for (let c = 0; c < 25; c++) nxt[c + 1] = cnt[c]; // every letter but 'z' moves one step up
    const z = cnt[25]; // each 'z' becomes "ab"
    nxt[0] = z;
    nxt[1] = (nxt[1] + z) % MOD;
    cnt = nxt;
  }
  let total = 0;
  for (const v of cnt) total = (total + v) % MOD;
  return total;
};

module.exports = { lengthAfterTransformations };
