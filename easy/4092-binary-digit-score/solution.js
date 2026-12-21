/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var calculateScore = function (a, b) {
  const bits = (x) => {
    let c = 0;
    while (x > 0) {
      c += x & 1;
      x >>= 1;
    }
    return c;
  };
  const s1 = bits(a);
  const s2 = bits(b);
  return s1 >= s2 ? s1 * s2 : Math.floor(s2 / s1);
};

module.exports = { calculateScore };
