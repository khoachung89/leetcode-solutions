/**
 * @param {number} num
 * @return {number}
 */
var minMaxDifference = function (num) {
  const s = String(num);
  // Largest: turn the first digit that is not 9 into 9 (every copy of it).
  let hi = s;
  for (const c of s) {
    if (c !== "9") {
      hi = s.split(c).join("9");
      break;
    }
  }
  // Smallest: turn the leading digit into 0 (every copy of it).
  const lo = s.split(s[0]).join("0");
  return Number(hi) - Number(lo);
};

module.exports = { minMaxDifference };
