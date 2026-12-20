class NumArray {
  /**
   * @param {number[]} nums
   */
  constructor(nums) {
    // prefix[i] = sum of the first i numbers, so prefix[0] = 0
    this.prefix = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) this.prefix[i + 1] = this.prefix[i] + nums[i];
  }

  /**
   * @param {number} left
   * @param {number} right
   * @return {number}
   */
  sumRange(left, right) {
    return this.prefix[right + 1] - this.prefix[left];
  }
}

module.exports = { NumArray };
