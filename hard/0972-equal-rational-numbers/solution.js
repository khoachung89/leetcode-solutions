/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isRationalEqual = function (s, t) {
  const [n1, d1] = toFraction(s);
  const [n2, d2] = toFraction(t);
  return n1 === n2 && d1 === d2;
};

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

// Turn "I.N(R)" into a reduced fraction [numerator, denominator].
// All values stay below 2^53 (at most 4 + 4 + 4 digits), so plain numbers are exact.
function toFraction(s) {
  const dot = s.indexOf(".");
  const integer = dot < 0 ? s : s.slice(0, dot);
  const rest = dot < 0 ? "" : s.slice(dot + 1);
  let nonRep = rest;
  let rep = "";
  const open = rest.indexOf("(");
  if (open >= 0) {
    nonRep = rest.slice(0, open);
    rep = rest.slice(open + 1, rest.length - 1);
  }
  const a = nonRep.length;
  const b = rep.length;
  const head = Number(integer) * 10 ** a + Number(nonRep || "0");
  let num;
  let den;
  // value = I + N / 10^a + R / (10^a * (10^b - 1))
  if (b === 0) {
    num = head;
    den = 10 ** a;
  } else {
    den = 10 ** a * (10 ** b - 1);
    num = head * (10 ** b - 1) + Number(rep);
  }
  const g = gcd(num, den);
  return [num / g, den / g];
}

module.exports = { isRationalEqual };
