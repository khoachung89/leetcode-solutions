export function findCheapestPrice(n: number, flights: number[][], src: number, dst: number, k: number): number {
  let cost: number[] = new Array(n).fill(Infinity); // cheapest price using at most `round` flights
  cost[src] = 0;
  for (let round = 0; round <= k; round++) {
    // k stops = at most k + 1 flights
    const nxt = cost.slice(); // relax from the previous round only
    for (const [u, v, price] of flights) {
      if (cost[u] + price < nxt[v]) nxt[v] = cost[u] + price;
    }
    cost = nxt;
  }
  return cost[dst] === Infinity ? -1 : cost[dst];
}
