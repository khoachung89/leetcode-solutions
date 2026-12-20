export function processQueries(queries: number[], m: number): number[] {
  const n = queries.length;
  const size = n + m;
  const tree: number[] = new Array(size + 1).fill(0);
  const add = (i: number, delta: number): void => {
    for (; i <= size; i += i & -i) tree[i] += delta;
  };
  const prefix = (i: number): number => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const pos: number[] = new Array(m + 1).fill(0);
  for (let v = 1; v <= m; v++) {
    pos[v] = n + v;
    add(pos[v], 1);
  }
  const result: number[] = [];
  let front = n;
  for (const q of queries) {
    result.push(prefix(pos[q]) - 1);
    add(pos[q], -1);
    pos[q] = front;
    add(front, 1);
    front--;
  }
  return result;
}
