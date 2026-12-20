/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var multiply = function (num1, num2) {
  if (num1 === "0" || num2 === "0") return "0";
  const m = num1.length;
  const n = num2.length;
  const digits = new Array(m + n).fill(0); // the product has at most m + n digits
  for (let i = m - 1; i >= 0; i--) {
    const a = num1.charCodeAt(i) - 48;
    for (let j = n - 1; j >= 0; j--) {
      // num1[i] * num2[j] lands on positions i + j (carry) and i + j + 1 (ones).
      const total = a * (num2.charCodeAt(j) - 48) + digits[i + j + 1];
      digits[i + j + 1] = total % 10;
      digits[i + j] += Math.floor(total / 10);
    }
  }
  const start = digits[0] === 0 ? 1 : 0; // at most one leading zero
  return digits.slice(start).join("");
};

module.exports = { multiply };
