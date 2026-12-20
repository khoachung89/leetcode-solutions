/**
 * @param {number[]} price
 * @param {number[][]} special
 * @param {number[]} needs
 * @return {number}
 */
var shoppingOffers = function (price, special, needs) {
  const n = price.length;
  const listCost = (items) => {
    let s = 0;
    for (let i = 0; i < n; i++) s += items[i] * price[i];
    return s;
  };
  // Keep only offers that are cheaper than buying the same items one by one.
  const offers = special.filter((o) => o[n] < listCost(o));
  const memo = new Map();
  const best = (need) => {
    const key = need.join(",");
    if (memo.has(key)) return memo.get(key);
    let cost = listCost(need); // buy everything at list price
    for (const o of offers) {
      const rest = need.map((v, i) => v - o[i]);
      if (rest.every((v) => v >= 0)) cost = Math.min(cost, o[n] + best(rest)); // offer must not overshoot
    }
    memo.set(key, cost);
    return cost;
  };
  return best(needs);
};

module.exports = { shoppingOffers };
