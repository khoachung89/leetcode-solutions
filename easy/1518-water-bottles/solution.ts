export function numWaterBottles(numBottles: number, numExchange: number): number {
  let drunk = numBottles;
  let empty = numBottles;
  while (empty >= numExchange) {
    const fresh = Math.floor(empty / numExchange);
    drunk += fresh;
    empty = (empty % numExchange) + fresh;
  }
  return drunk;
}
