/**
 * @param {number} n
 * @return {number}
 */
var countHousePlacements = function (n) {
  const MOD = 1000000007n;
  // ways for one side: no two houses on neighbouring plots (Fibonacci-like)
  // empty = ways ending with an empty plot, house = ways ending with a house
  let empty = 1;
  let house = 1;
  for (let i = 0; i < n - 1; i++) {
    [empty, house] = [(empty + house) % 1000000007, empty];
  }
  const oneSide = BigInt((empty + house) % 1000000007);
  // the two sides of the street are independent; BigInt keeps the square exact
  return Number((oneSide * oneSide) % MOD);
};

module.exports = { countHousePlacements };
