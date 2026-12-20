function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

/**
 * @param {string} expression
 * @return {string}
 */
var fractionAddition = function (expression) {
  let num = 0, den = 1; // running sum num/den, kept in lowest terms
  let i = 0;
  const n = expression.length;
  const isDigit = (ch) => ch >= "0" && ch <= "9";
  while (i < n) {
    let sign = 1;
    if (expression[i] === "+" || expression[i] === "-") {
      sign = expression[i] === "-" ? -1 : 1;
      i++;
    }
    let a = 0;
    while (expression[i] !== "/") a = a * 10 + (expression.charCodeAt(i++) - 48);
    i++; // skip '/'
    let b = 0;
    while (i < n && isDigit(expression[i])) b = b * 10 + (expression.charCodeAt(i++) - 48);
    // num/den + sign*a/b, then reduce.
    num = num * b + sign * a * den;
    den *= b;
    const g = gcd(Math.abs(num), den);
    num /= g;
    den /= g;
  }
  return `${num}/${den}`;
};

module.exports = { fractionAddition };
