/**
 * @param {string} s
 * @return {string}
 */
var modifyString = function (s) {
  const chars = s.split("");
  const n = chars.length;
  for (let i = 0; i < n; i++) {
    if (chars[i] !== "?") continue;
    for (const c of "abc") {
      // at most two neighbours, so one of three letters is free
      if ((i > 0 && chars[i - 1] === c) || (i + 1 < n && chars[i + 1] === c)) continue;
      chars[i] = c;
      break;
    }
  }
  return chars.join("");
};

module.exports = { modifyString };
