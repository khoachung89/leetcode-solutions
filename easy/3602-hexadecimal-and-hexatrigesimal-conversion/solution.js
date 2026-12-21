/**
 * @param {number} n
 * @return {string}
 */
var concatHex36 = function (n) {
  const digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const toBase = (x, b) => {
    if (x === 0) return "0";
    let out = "";
    while (x > 0) {
      out = digits[x % b] + out;
      x = Math.floor(x / b);
    }
    return out;
  };
  return toBase(n * n, 16) + toBase(n * n * n, 36);
};

module.exports = { concatHex36 };
