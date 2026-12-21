export function maxAmount(initialCurrency: string, pairs1: string[][], rates1: number[],
                          pairs2: string[][], rates2: number[]): number {
  // value.get(c) = units of c bought by one unit of initialCurrency on that day's graph
  const values = (pairs: string[][], rates: number[]): Map<string, number> => {
    const graph = new Map<string, [string, number][]>();
    const link = (a: string, b: string, r: number) => {
      if (!graph.has(a)) graph.set(a, []);
      graph.get(a)!.push([b, r]);
    };
    pairs.forEach(([a, b], i) => {
      link(a, b, rates[i]);
      link(b, a, 1 / rates[i]);
    });
    const value = new Map<string, number>([[initialCurrency, 1]]);
    const stack = [initialCurrency];
    while (stack.length) {
      const cur = stack.pop()!;
      for (const [nxt, r] of graph.get(cur) || []) {
        if (!value.has(nxt)) {
          value.set(nxt, value.get(cur)! * r);
          stack.push(nxt);
        }
      }
    }
    return value;
  };

  const day1 = values(pairs1, rates1);
  const day2 = values(pairs2, rates2);
  let best = 1;
  for (const [c, amount] of day1) {
    if (day2.has(c)) best = Math.max(best, amount / day2.get(c)!);
  }
  return best;
}
