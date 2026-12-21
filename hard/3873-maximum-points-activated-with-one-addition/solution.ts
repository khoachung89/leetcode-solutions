export function maxActivated(points: number[][]): number {
  // one union-find node per distinct x (a column) and per distinct y (a row)
  const xs = new Map<number, number>();
  const ys = new Map<number, number>();
  const parent: number[] = [];
  const node = (map: Map<number, number>, key: number): number => {
    let id = map.get(key);
    if (id === undefined) {
      id = parent.length;
      parent.push(id);
      map.set(key, id);
    }
    return id;
  };
  const find = (a: number): number => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]];
      a = parent[a];
    }
    return a;
  };
  for (const [x, y] of points) {
    const a = find(node(xs, x));
    const b = find(node(ys, y));
    if (a !== b) parent[a] = b;
  }
  const size = new Map<number, number>();
  for (const [x] of points) {
    const root = find(xs.get(x)!);
    size.set(root, (size.get(root) ?? 0) + 1);
  }
  // the new point lights the component of its column and the component of its row
  const top = [...size.values()].sort((p, q) => q - p);
  return top[0] + (top.length > 1 ? top[1] : 0) + 1;
}
