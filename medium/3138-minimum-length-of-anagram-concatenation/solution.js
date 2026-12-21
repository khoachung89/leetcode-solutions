/**
 * @param {string} s
 * @return {number}
 */
var minAnagramLength = function (s) {
  const n = s.length;
  const works = (d) => {
    const first = new Array(26).fill(0);
    for (let i = 0; i < d; i++) first[s.charCodeAt(i) - 97]++;
    for (let start = d; start < n; start += d) {
      const cur = new Array(26).fill(0);
      for (let i = start; i < start + d; i++) cur[s.charCodeAt(i) - 97]++;
      for (let c = 0; c < 26; c++) if (cur[c] !== first[c]) return false;
    }
    return true;
  };
  for (let d = 1; d <= n; d++) {
    if (n % d === 0 && works(d)) return d;
  }
  return n;
};

module.exports = { minAnagramLength };
