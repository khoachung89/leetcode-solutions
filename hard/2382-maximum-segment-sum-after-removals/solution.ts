export function maximumSegmentSum(nums: number[], removeQueries: number[]): number[] {
  const n = nums.length;
  const parent: number[] = Array.from({ length: n }, (_, i) => i);
  const segSum: number[] = new Array(n).fill(0); // sum of the segment whose root is i
  const active: boolean[] = new Array(n).fill(false); // has position i been put back yet?
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  const union = (a: number, b: number): number => {
    const ra = find(a), rb = find(b);
    parent[rb] = ra;
    segSum[ra] += segSum[rb];
    return ra;
  };
  const answer: number[] = new Array(n).fill(0);
  let best = 0;
  // Undo the removals from last to first.
  for (let i = n - 1; i >= 0; i--) {
    answer[i] = best;
    const p = removeQueries[i];
    active[p] = true;
    segSum[p] = nums[p];
    let root = p;
    if (p > 0 && active[p - 1]) root = union(p - 1, root);
    if (p + 1 < n && active[p + 1]) root = union(root, p + 1);
    best = Math.max(best, segSum[find(root)]);
  }
  return answer;
}
