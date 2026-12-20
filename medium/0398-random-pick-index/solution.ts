export class Solution {
  // value -> every index where it occurs, built once in O(n)
  private where = new Map<number, number[]>();

  constructor(nums: number[]) {
    nums.forEach((x, i) => {
      const idxs = this.where.get(x);
      if (idxs) idxs.push(i);
      else this.where.set(x, [i]);
    });
  }

  pick(target: number): number {
    const idxs = this.where.get(target) as number[]; // the target is guaranteed to occur
    return idxs[Math.floor(Math.random() * idxs.length)];
  }
}
