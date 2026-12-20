// Fenwick tree (binary indexed tree) over the array, 1-based inside.
export class NumArray {
  private n: number;
  private nums: number[];
  private tree: number[];

  constructor(nums: number[]) {
    this.n = nums.length;
    this.nums = nums.slice();
    this.tree = new Array<number>(this.n + 1).fill(0);
    for (let i = 0; i < this.n; i++) {
      // O(n) build: push each node into its parent
      const j = i + 1;
      this.tree[j] += nums[i];
      const parent = j + (j & -j);
      if (parent <= this.n) this.tree[parent] += this.tree[j];
    }
  }

  // Sum of the first i elements.
  private prefix(i: number): number {
    let total = 0;
    for (; i > 0; i -= i & -i) total += this.tree[i];
    return total;
  }

  update(index: number, val: number): void {
    const delta = val - this.nums[index];
    this.nums[index] = val;
    for (let i = index + 1; i <= this.n; i += i & -i) this.tree[i] += delta;
  }

  sumRange(left: number, right: number): number {
    return this.prefix(right + 1) - this.prefix(left);
  }
}
