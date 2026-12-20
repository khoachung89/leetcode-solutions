export function waysToBuyPensPencils(total: number, cost1: number, cost2: number): number {
  let ways = 0;
  // Fix the number of pens; the money left decides how many pencil counts fit (0 included).
  for (let left = total; left >= 0; left -= cost1) {
    ways += Math.floor(left / cost2) + 1;
  }
  return ways;
}
