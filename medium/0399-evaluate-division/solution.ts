export function calcEquation(equations: string[][], values: number[], queries: string[][]): number[] {
  const parent = new Map<string, string>();
  const weight = new Map<string, number>(); // weight[x] = x / parent[x]

  // Returns the root of x and makes weight[x] = x / root.
  const find = (x: string): string => {
    const p = parent.get(x)!;
    if (p !== x) {
      const root = find(p);
      weight.set(x, weight.get(x)! * weight.get(p)!);
      parent.set(x, root);
    }
    return parent.get(x)!;
  };

  for (let i = 0; i < equations.length; i++) {
    const [a, b] = equations[i];
    for (const x of [a, b]) {
      if (!parent.has(x)) {
        parent.set(x, x);
        weight.set(x, 1);
      }
    }
    const ra = find(a), rb = find(b);
    if (ra !== rb) {
      // a = v * b, a = weight[a] * ra, b = weight[b] * rb
      parent.set(ra, rb);
      weight.set(ra, (values[i] * weight.get(b)!) / weight.get(a)!);
    }
  }

  return queries.map(([c, d]) => {
    if (!parent.has(c) || !parent.has(d) || find(c) !== find(d)) return -1;
    return weight.get(c)! / weight.get(d)!;
  });
}
