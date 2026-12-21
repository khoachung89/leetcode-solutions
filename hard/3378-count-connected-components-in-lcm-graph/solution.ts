export function countComponents(nums: number[], threshold: number): number {
  const parent = new Int32Array(threshold + 1);
  for (let i = 0; i <= threshold; i++) parent[i] = i;
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let big = 0;
  for (const x of nums) {
    if (x > threshold) {
      big++; // lcm with anything is at least x, so it stays alone
      continue;
    }
    const rx = find(x);
    for (let mult = 2 * x; mult <= threshold; mult += x) {
      const rm = find(mult);
      if (rm !== rx) parent[rm] = rx;
    }
  }
  const roots = new Set<number>();
  for (const x of nums) if (x <= threshold) roots.add(find(x));
  return big + roots.size;
}
