/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var generateString = function (str1, str2) {
  const n = str1.length, m = str2.length, L = n + m - 1;
  const word = new Array(L).fill("");
  const fixed = new Array(L).fill(false);
  // 1) every 'T' forces a copy of str2
  for (let i = 0; i < n; i++) {
    if (str1[i] !== "T") continue;
    for (let j = 0; j < m; j++) {
      if (fixed[i + j] && word[i + j] !== str2[j]) return "";
      word[i + j] = str2[j];
      fixed[i + j] = true;
    }
  }
  // 2) free cells start as the smallest letter
  for (let p = 0; p < L; p++) if (!fixed[p]) word[p] = "a";
  // 3) break every 'F' window that still equals str2
  for (let i = 0; i < n; i++) {
    if (str1[i] !== "F") continue;
    let equal = true;
    for (let j = 0; j < m && equal; j++) if (word[i + j] !== str2[j]) equal = false;
    if (!equal) continue;
    let p = i + m - 1;
    while (p >= i && fixed[p]) p--;
    if (p < i) return "";
    word[p] = "b"; // was 'a', so the window now differs
  }
  return word.join("");
};

module.exports = { generateString };
