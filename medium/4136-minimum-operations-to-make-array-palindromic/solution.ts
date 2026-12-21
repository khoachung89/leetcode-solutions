export function minOperations(nums: number[]): number {
  const parent = new Map<number, number>();
  const find = (x: number): number => {
    if (!parent.has(x)) parent.set(x, x);
    let root = x;
    while (parent.get(root)! !== root) root = parent.get(root)!;
    while (parent.get(x)! !== root) {
      const next = parent.get(x)!;
      parent.set(x, root); // path compression
      x = next;
    }
    return root;
  };
  let ops = 0;
  for (let i = 0, j = nums.length - 1; i < j; i++, j--) {
    const a = find(nums[i]);
    const b = find(nums[j]);
    if (a !== b) {
      parent.set(a, b); // two value classes must become one: one replacement
      ops++;
    }
  }
  return ops;
}
