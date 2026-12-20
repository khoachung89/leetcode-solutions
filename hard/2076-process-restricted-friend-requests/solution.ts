export function friendRequests(n: number, restrictions: number[][], requests: number[][]): boolean[] {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };

  const result: boolean[] = [];
  for (const [u, v] of requests) {
    const ru = find(u), rv = find(v);
    if (ru === rv) {
      result.push(true); // already in the same group
      continue;
    }
    let ok = true;
    // Merging ru and rv is forbidden if some restricted pair would end up together.
    for (const [x, y] of restrictions) {
      const rx = find(x), ry = find(y);
      if ((rx === ru && ry === rv) || (rx === rv && ry === ru)) {
        ok = false;
        break;
      }
    }
    if (ok) parent[ru] = rv;
    result.push(ok);
  }
  return result;
}
