/**
 * @param {string} s
 * @return {boolean}
 */
var splitString = function (s) {
  // BigInt: a piece can have up to 19 digits, beyond Number's exact range.
  const n = s.length;
  const restFits = (i, prev) => {
    // Can s[i..] be split into prev - 1, prev - 2, ...?
    if (i === n) return true;
    const want = prev - 1n;
    let val = 0n;
    for (let j = i; j < n; j++) {
      val = val * 10n + BigInt(s.charCodeAt(j) - 48);
      if (val > want) break; // digits only make it larger
      if (val === want && restFits(j + 1, val)) return true;
    }
    return false;
  };
  let first = 0n;
  for (let j = 0; j < n - 1; j++) {
    // the first piece cannot be the whole string
    first = first * 10n + BigInt(s.charCodeAt(j) - 48);
    if (restFits(j + 1, first)) return true;
  }
  return false;
};

module.exports = { splitString };
