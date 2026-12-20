class Solution {
  /**
   * @param {number[]} nums
   */
  constructor(nums) {
    this.original = nums.slice();
  }

  /** @return {number[]} */
  reset() {
    return this.original.slice();
  }

  /** @return {number[]} */
  shuffle() {
    // Fisher-Yates: fill positions from the end, each with a uniform pick among the items not placed yet.
    const a = this.original.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)); // 0..i inclusive; i itself means "stay"
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
}

module.exports = { Solution };
