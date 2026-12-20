/**
 * @param {number} numerator
 * @param {number} denominator
 * @return {string}
 */
var fractionToDecimal = function (numerator, denominator) {
  if (numerator === 0) return "0";
  const out = [];
  if (numerator < 0 !== denominator < 0) out.push("-");
  const n = Math.abs(numerator);
  const d = Math.abs(denominator);
  out.push(String(Math.floor(n / d)));
  let r = n % d;
  if (r === 0) return out.join("");
  out.push(".");
  const seen = new Map(); // remainder -> index in out of the digit it produces
  while (r !== 0) {
    if (seen.has(r)) {
      out.splice(seen.get(r), 0, "(");
      out.push(")");
      break;
    }
    seen.set(r, out.length);
    r *= 10;
    out.push(String(Math.floor(r / d)));
    r %= d;
  }
  return out.join("");
};

module.exports = { fractionToDecimal };
