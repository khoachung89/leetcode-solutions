/**
 * @param {number[]} costs
 * @param {number} coins
 * @return {number}
 */
var maxIceCream = function (costs, coins) {
  let top = 0;
  for (const c of costs) if (c > top) top = c;
  const count = new Array(top + 1).fill(0);
  for (const c of costs) count[c]++;
  let bought = 0;
  for (let price = 1; price <= top; price++) { // cheapest first (counting sort)
    if (count[price] === 0) continue;
    if (price > coins) break;
    const take = Math.min(count[price], Math.floor(coins / price));
    bought += take;
    coins -= take * price;
  }
  return bought;
};

module.exports = { maxIceCream };
