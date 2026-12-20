/**
 * @param {string} s
 * @return {number}
 */
var beautySum = function (s) {
  const n = s.length;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const cnt = new Array(26).fill(0);
    for (let j = i; j < n; j++) {
      cnt[s.charCodeAt(j) - 97]++;
      let hi = 0, lo = n + 1;
      for (const c of cnt) {
        if (c > 0) {
          if (c > hi) hi = c;
          if (c < lo) lo = c;
        }
      }
      total += hi - lo; // beauty of s[i..j]
    }
  }
  return total;
};

module.exports = { beautySum };
