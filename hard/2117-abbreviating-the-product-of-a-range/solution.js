/**
 * @param {number} left
 * @param {number} right
 * @return {string}
 */
var abbreviateProduct = function (left, right) {
  // 1. Trailing zeros = min(#factors of 2, #factors of 5) in the product.
  let twos = 0;
  let fives = 0;
  for (let i = left; i <= right; i++) {
    let x = i;
    while (x % 2 === 0) { x /= 2; twos++; }
    while (x % 5 === 0) { x /= 5; fives++; }
  }
  const zeros = Math.min(twos, fives);

  // 2. Second pass: remove `zeros` twos and fives; track exact (< 1e10), last 5 digits, leading digits.
  const LIMIT = 1e10;
  let rem2 = zeros;
  let rem5 = zeros;
  let exact = 1; // stays below 1e10 * 1e4 < 2^53 while used
  let big = false;
  let suffix = 1;
  let lead = 1.0;
  for (let i = left; i <= right; i++) {
    let x = i;
    while (rem2 > 0 && x % 2 === 0) { x /= 2; rem2--; }
    while (rem5 > 0 && x % 5 === 0) { x /= 5; rem5--; }
    suffix = (suffix * x) % 100000;
    if (!big) {
      exact *= x;
      if (exact >= LIMIT) big = true;
    }
    lead *= i;
    while (lead >= 1e10) lead /= 10;
  }

  if (!big) return `${exact}e${zeros}`;
  while (lead >= 1e5) lead /= 10;
  return `${Math.floor(lead)}...${String(suffix).padStart(5, "0")}e${zeros}`;
};

module.exports = { abbreviateProduct };
