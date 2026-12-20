/**
 * @param {string} s
 * @return {string}
 */
var toLowerCase = function (s) {
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    // 'A'..'Z' are codes 65..90; adding 32 gives 'a'..'z'
    out += c >= 65 && c <= 90 ? String.fromCharCode(c + 32) : s[i];
  }
  return out;
};

module.exports = { toLowerCase };
