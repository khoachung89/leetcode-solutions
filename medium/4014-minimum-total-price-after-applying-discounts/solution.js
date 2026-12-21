/**
 * @param {number[]} prices
 * @param {number[]} discounts
 * @return {number}
 */
var minPrice = function (prices, discounts) {
  // A discount d on price p saves p * d / 100. Maximise total savings: match the
  // largest discounts with the largest prices, both sorted in decreasing order
  // (rearrangement inequality). Work in integer hundredths, divide once at the end.
  const p = [...prices].sort((x, y) => y - x);
  const d = [...discounts].sort((x, y) => y - x);
  let saved = 0;
  for (let i = 0; i < Math.min(p.length, d.length); i++) saved += p[i] * d[i];
  let sum = 0;
  for (const x of prices) sum += x;
  return (sum * 100 - saved) / 100;
};

module.exports = { minPrice };
