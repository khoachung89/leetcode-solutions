// Fenwick tree (binary indexed tree) over the array, 1-based inside.
class NumArray {
  /**
   * @param {number[]} nums
   */
  constructor(nums) {
    this.n = nums.length;
    this.nums = nums.slice();
    this.tree = new Array(this.n + 1).fill(0);
    for (let i = 0; i < this.n; i++) {
      // O(n) build: push each node into its parent
      const j = i + 1;
      this.tree[j] += nums[i];
      const parent = j + (j & -j);
      if (parent <= this.n) this.tree[parent] += this.tree[j];
    }
  }

  // Sum of the first i elements.
  prefix(i) {
    let total = 0;
    for (; i > 0; i -= i & -i) total += this.tree[i];
    return total;
  }

  /**
   * @param {number} index
   * @param {number} val
   * @return {void}
   */
  update(index, val) {
    const delta = val - this.nums[index];
    this.nums[index] = val;
    for (let i = index + 1; i <= this.n; i += i & -i) this.tree[i] += delta;
  }

  /**
   * @param {number} left
   * @param {number} right
   * @return {number}
   */
  sumRange(left, right) {
    return this.prefix(right + 1) - this.prefix(left);
  }
}

module.exports = { NumArray };
