/**
 * @param {string} s
 * @return {string}
 */
var lastNonEmptyString = function (s) {
  const count = new Array(26).fill(0);
  const last = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    count[c]++;
    last[c] = i;
  }
  const top = Math.max(...count);
  // letters with the top count survive the last round, in order of their last position
  const keep = [];
  for (let c = 0; c < 26; c++) if (count[c] === top) keep.push(c);
  keep.sort((a, b) => last[a] - last[b]);
  return keep.map((c) => String.fromCharCode(97 + c)).join("");
};

module.exports = { lastNonEmptyString };
