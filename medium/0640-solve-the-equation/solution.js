/**
 * @param {string} equation
 * @return {string}
 */
var solveEquation = function (equation) {
  // Returns [coefficient of x, constant] of a side like "-2x+3-x".
  const parse = (side) => {
    let coef = 0;
    let konst = 0;
    let i = 0;
    const n = side.length;
    while (i < n) {
      let sign = 1;
      if (side[i] === "+" || side[i] === "-") {
        sign = side[i] === "-" ? -1 : 1;
        i++;
      }
      let j = i;
      while (j < n && side[j] >= "0" && side[j] <= "9") j++;
      const digits = side.slice(i, j);
      if (j < n && side[j] === "x") {
        coef += sign * (digits ? Number(digits) : 1); // "x" alone means 1x
        j++;
      } else {
        konst += sign * Number(digits);
      }
      i = j;
    }
    return [coef, konst];
  };
  const [left, right] = equation.split("=");
  const [a1, b1] = parse(left);
  const [a2, b2] = parse(right);
  const a = a1 - a2;
  const b = b2 - b1; // a * x = b
  if (a === 0) return b === 0 ? "Infinite solutions" : "No solution";
  return "x=" + b / a;
};

module.exports = { solveEquation };
