/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
var repeatedStringMatch = function (a, b) {
  const n = a.length;
  const m = b.length;
  // Failure function (KMP) of the pattern b.
  const fail = new Array(m).fill(0);
  for (let i = 1, k = 0; i < m; i++) {
    while (k && b[i] !== b[k]) k = fail[k - 1];
    if (b[i] === b[k]) k++;
    fail[i] = k;
  }
  // Any match must start inside the first copy of a, so it ends within
  // n + m characters of the infinite string a + a + a + ...
  let j = 0;
  for (let i = 0; i < n + m; i++) {
    const c = a[i % n];
    while (j && c !== b[j]) j = fail[j - 1];
    if (c === b[j]) j++;
    if (j === m) return Math.floor(i / n) + 1; // copies needed to reach index i
  }
  return -1;
};

module.exports = { repeatedStringMatch };
