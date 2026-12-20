/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var complexNumberMultiply = function (num1, num2) {
  // "a+bi": the real part ends at the first '+'; b may carry its own '-'.
  const parse = (s) => {
    const plus = s.indexOf("+");
    return [parseInt(s.slice(0, plus), 10), parseInt(s.slice(plus + 1, -1), 10)];
  };
  const [a, b] = parse(num1);
  const [c, d] = parse(num2);
  // (a + bi)(c + di) = (ac - bd) + (ad + bc)i, since i^2 = -1
  return `${a * c - b * d}+${a * d + b * c}i`;
};

module.exports = { complexNumberMultiply };
