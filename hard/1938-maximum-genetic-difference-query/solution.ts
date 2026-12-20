export function maxGeneticDifference(parents: number[], queries: number[][]): number[] {
  const BITS = 18;
  const n = parents.length;
  const children: number[][] = Array.from({ length: n }, () => []);
  let root = -1;
  for (let i = 0; i < n; i++) {
    if (parents[i] === -1) root = i;
    else children[parents[i]].push(i);
  }
  const byNode: [number, number][][] = Array.from({ length: n }, () => []);
  queries.forEach(([node, val], qi) => byNode[node].push([val, qi]));

  const cap = n * BITS + 1;
  const nxt0 = new Int32Array(cap), nxt1 = new Int32Array(cap), cnt = new Int32Array(cap);
  let size = 1;
  const update = (x: number, d: number): void => {
    let cur = 0;
    for (let b = BITS - 1; b >= 0; b--) {
      const arr = (x >> b) & 1 ? nxt1 : nxt0;
      if (arr[cur] === 0) arr[cur] = size++;
      cur = arr[cur];
      cnt[cur] += d;
    }
  };
  const best = (x: number): number => {
    let cur = 0, res = 0;
    for (let b = BITS - 1; b >= 0; b--) {
      const bit = (x >> b) & 1;
      const want = bit ? nxt0[cur] : nxt1[cur];
      if (want && cnt[want] > 0) {
        res |= 1 << b;
        cur = want;
      } else {
        cur = bit ? nxt1[cur] : nxt0[cur];
      }
    }
    return res;
  };

  const ans: number[] = new Array(queries.length).fill(0);
  const stack: [number, boolean][] = [[root, false]];
  while (stack.length) {
    const [node, leaving] = stack.pop()!;
    if (leaving) { update(node, -1); continue; }
    update(node, 1);
    for (const [val, qi] of byNode[node]) ans[qi] = best(val);
    stack.push([node, true]);
    for (const c of children[node]) stack.push([c, false]);
  }
  return ans;
}
