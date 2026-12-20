class Solution {
  /**
   * @param {number[]} nums
   */
  constructor(nums) {
    // value -> every index where it occurs, built once in O(n)
    this.where = new Map();
    nums.forEach((x, i) => {
      if (!this.where.has(x)) this.where.set(x, []);
      this.where.get(x).push(i);
    });
  }

  /**
   * @param {number} target
   * @return {number}
   */
  pick(target) {
    const idxs = this.where.get(target); // the target is guaranteed to occur
    return idxs[Math.floor(Math.random() * idxs.length)];
  }
}

module.exports = { Solution };
