/**
 * @param {number} num
 * @return {number}
 */
var maxDiff = function (num) {
  const s = String(num);

  // Largest: turn the first digit that is not 9 into 9 (everywhere it occurs).
  let hi = s;
  for (const ch of s) {
    if (ch !== "9") {
      hi = s.split(ch).join("9");
      break;
    }
  }

  // Smallest: make the leading digit 1 if it is not already; otherwise turn the
  // first later digit that is neither 0 nor 1 into 0 (it cannot be the leading digit).
  let lo = s;
  if (s[0] !== "1") {
    lo = s.split(s[0]).join("1");
  } else {
    for (let i = 1; i < s.length; i++) {
      if (s[i] !== "0" && s[i] !== "1") {
        lo = s.split(s[i]).join("0");
        break;
      }
    }
  }

  return Number(hi) - Number(lo);
};

module.exports = { maxDiff };
