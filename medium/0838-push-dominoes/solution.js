/**
 * @param {string} dominoes
 * @return {string}
 */
var pushDominoes = function (dominoes) {
  const s = dominoes.split("");
  const n = s.length;
  // Pretend there is an 'L' before the start and an 'R' after the end:
  // neither pushes anything into the string.
  let prev = -1;
  let prevC = "L";
  for (let j = 0; j <= n; j++) {
    const c = j < n ? s[j] : "R";
    if (c === ".") continue;
    if (prevC === c) {
      // Same direction on both sides: everything between falls that way.
      for (let i = prev + 1; i < j; i++) s[i] = c;
    } else if (prevC === "R" && c === "L") {
      // Pushed from both sides: the halves fall inward, a middle one stays up.
      let lo = prev + 1;
      let hi = j - 1;
      while (lo < hi) {
        s[lo++] = "R";
        s[hi--] = "L";
      }
    }
    // prevC === 'L' and c === 'R': nothing pushes the dots between them.
    prev = j;
    prevC = c;
  }
  return s.join("");
};

module.exports = { pushDominoes };
