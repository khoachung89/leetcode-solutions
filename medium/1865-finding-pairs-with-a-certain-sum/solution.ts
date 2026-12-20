export class FindSumPairs {
  private nums1: number[]; // short array: scanned on every count
  private nums2: number[]; // long array: kept as value counts, updated on add
  private freq = new Map<number, number>();

  constructor(nums1: number[], nums2: number[]) {
    this.nums1 = nums1;
    this.nums2 = nums2;
    for (const v of nums2) this.freq.set(v, (this.freq.get(v) ?? 0) + 1);
  }

  add(index: number, val: number): void {
    const old = this.nums2[index];
    this.freq.set(old, this.freq.get(old)! - 1);
    this.nums2[index] = old + val;
    this.freq.set(old + val, (this.freq.get(old + val) ?? 0) + 1);
  }

  count(tot: number): number {
    let pairs = 0;
    for (const x of this.nums1) pairs += this.freq.get(tot - x) ?? 0;
    return pairs;
  }
}
