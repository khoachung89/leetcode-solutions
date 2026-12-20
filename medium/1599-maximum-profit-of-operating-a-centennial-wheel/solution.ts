export function minOperationsMaxProfit(customers: number[], boardingCost: number, runningCost: number): number {
  let waiting = 0, profit = 0, bestProfit = 0, bestTurns = -1;
  let i = 0;
  while (i < customers.length || waiting > 0) {
    if (i < customers.length) waiting += customers[i];
    const board = Math.min(4, waiting);
    waiting -= board;
    profit += board * boardingCost - runningCost;
    i++; // i rotations done
    if (profit > bestProfit) { // strict: keep the earliest rotation count
      bestProfit = profit;
      bestTurns = i;
    }
  }
  return bestTurns;
}
