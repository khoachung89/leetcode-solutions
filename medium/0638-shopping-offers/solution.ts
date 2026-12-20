export function shoppingOffers(price: number[], special: number[][], needs: number[]): number {
  const n = price.length;
  const listCost = (items: number[]): number => {
    let s = 0;
    for (let i = 0; i < n; i++) s += items[i] * price[i];
    return s;
  };
  // Keep only offers that are cheaper than buying the same items one by one.
  const offers = special.filter((o) => o[n] < listCost(o));
  const memo = new Map<string, number>();
  const best = (need: number[]): number => {
    const key = need.join(",");
    const known = memo.get(key);
    if (known !== undefined) return known;
    let cost = listCost(need); // buy everything at list price
    for (const o of offers) {
      const rest = need.map((v, i) => v - o[i]);
      if (rest.every((v) => v >= 0)) cost = Math.min(cost, o[n] + best(rest)); // offer must not overshoot
    }
    memo.set(key, cost);
    return cost;
  };
  return best(needs);
}
