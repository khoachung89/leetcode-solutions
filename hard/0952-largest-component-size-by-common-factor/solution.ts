export function largestComponentSize(nums: number[]): number {
  // Union-find over the values 0..max: each number is joined with each of
  // its prime factors, so numbers sharing a prime end up in one set.
  let size = 0;
  for (const x of nums) size = Math.max(size, x + 1);
  const parent = new Int32Array(size);
  for (let i = 0; i < size; i++) parent[i] = i;
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  const union = (a: number, b: number): void => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };
  for (const x of nums) {
    let n = x;
    for (let p = 2; p * p <= n; p++) {
      // trial division up to sqrt
      if (n % p === 0) {
        union(x, p);
        while (n % p === 0) n /= p;
      }
    }
    if (n > 1) union(x, n); // a prime factor larger than sqrt(x) is left over
  }
  const count = new Map<number, number>();
  let best = 0;
  for (const x of nums) {
    const r = find(x);
    const c = (count.get(r) ?? 0) + 1;
    count.set(r, c);
    best = Math.max(best, c);
  }
  return best;
}
