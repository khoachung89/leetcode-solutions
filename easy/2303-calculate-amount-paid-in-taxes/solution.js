/**
 * @param {number[][]} brackets
 * @param {number} income
 * @return {number}
 */
var calculateTax = function (brackets, income) {
  let tax = 0, prev = 0; // tax is kept as dollars * percent until the end
  for (const [upper, percent] of brackets) {
    if (income <= prev) break;
    tax += (Math.min(income, upper) - prev) * percent;
    prev = upper;
  }
  return tax / 100;
};

module.exports = { calculateTax };
