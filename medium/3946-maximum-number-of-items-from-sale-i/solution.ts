export function maximumSaleItems(items: number[][], budget: number): number {
  let maxF = 0, cheapest = Infinity;
  for (const [f, p] of items) {
    maxF = Math.max(maxF, f);
    cheapest = Math.min(cheapest, p);
  }
  const cnt: number[] = new Array(maxF + 1).fill(0);
  for (const [f] of items) cnt[f]++;
  // 0/1 knapsack on "first copy" of each item: it is worth itself plus one free
  // copy of every other item whose factor is a multiple of this factor
  const dp: number[] = new Array(budget + 1).fill(0); // dp[c]: best value of first copies costing at most c
  for (const [f, p] of items) {
    let gain = 0; // 1 + bonus (cnt includes the item itself)
    for (let x = f; x <= maxF; x += f) gain += cnt[x];
    for (let c = budget; c >= p; c--) dp[c] = Math.max(dp[c], dp[c - p] + gain);
  }
  // every other copy is worth exactly 1, so spend the rest on the cheapest item
  let best = 0;
  for (let c = 0; c <= budget; c++) best = Math.max(best, dp[c] + Math.floor((budget - c) / cheapest));
  return best;
}
