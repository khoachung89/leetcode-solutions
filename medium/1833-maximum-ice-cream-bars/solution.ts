export function maxIceCream(costs: number[], coins: number): number {
  let top = 0;
  for (const c of costs) if (c > top) top = c;
  const count: number[] = new Array(top + 1).fill(0);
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
}
