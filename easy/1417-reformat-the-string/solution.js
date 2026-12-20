/**
 * @param {string} s
 * @return {string}
 */
var reformat = function (s) {
  // Split into letters and digits. They can alternate only if the counts differ by at
  // most one; the larger group then takes the even positions (it starts and ends).
  let big = [];
  let small = [];
  for (const ch of s) (ch >= "0" && ch <= "9" ? small : big).push(ch);
  if (Math.abs(big.length - small.length) > 1) return "";
  if (big.length < small.length) [big, small] = [small, big];
  const out = [];
  for (let i = 0; i < big.length; i++) {
    out.push(big[i]);
    if (i < small.length) out.push(small[i]);
  }
  return out.join("");
};

module.exports = { reformat };
