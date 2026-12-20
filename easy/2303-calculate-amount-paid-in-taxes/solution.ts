export function calculateTax(brackets: number[][], income: number): number {
  let tax = 0, prev = 0; // tax is kept as dollars * percent until the end
  for (const [upper, percent] of brackets) {
    if (income <= prev) break;
    tax += (Math.min(income, upper) - prev) * percent;
    prev = upper;
  }
  return tax / 100;
}
