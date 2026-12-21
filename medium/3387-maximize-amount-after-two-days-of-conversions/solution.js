/**
 * @param {string} initialCurrency
 * @param {string[][]} pairs1
 * @param {number[]} rates1
 * @param {string[][]} pairs2
 * @param {number[]} rates2
 * @return {number}
 */
var maxAmount = function (initialCurrency, pairs1, rates1, pairs2, rates2) {
  // value.get(c) = units of c bought by one unit of initialCurrency on that day's graph
  const values = (pairs, rates) => {
    const graph = new Map();
    const link = (a, b, r) => {
      if (!graph.has(a)) graph.set(a, []);
      graph.get(a).push([b, r]);
    };
    pairs.forEach(([a, b], i) => {
      link(a, b, rates[i]);
      link(b, a, 1 / rates[i]);
    });
    const value = new Map([[initialCurrency, 1]]);
    const stack = [initialCurrency];
    while (stack.length) {
      const cur = stack.pop();
      for (const [nxt, r] of graph.get(cur) || []) {
        if (!value.has(nxt)) {
          value.set(nxt, value.get(cur) * r);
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
    if (day2.has(c)) best = Math.max(best, amount / day2.get(c));
  }
  return best;
};

module.exports = { maxAmount };
