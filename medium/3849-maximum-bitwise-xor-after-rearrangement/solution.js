/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
var maximumXor = function (s, t) {
  let ones = 0;
  for (const c of t) if (c === "1") ones++;
  let zeros = t.length - ones;
  const out = new Array(s.length);
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "0") {
      if (ones > 0) { ones--; out[i] = "1"; } else { zeros--; out[i] = "0"; }
    } else {
      if (zeros > 0) { zeros--; out[i] = "1"; } else { ones--; out[i] = "0"; }
    }
  }
  return out.join("");
};

module.exports = { maximumXor };
