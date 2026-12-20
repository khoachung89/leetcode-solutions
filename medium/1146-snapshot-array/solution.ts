export class SnapshotArray {
  // For each index, the snap ids at which it changed and the values it took,
  // both in increasing snap order. Every index starts at 0 in snap 0.
  private snaps: number[][];
  private values: number[][];
  private snapId = 0;

  constructor(length: number) {
    this.snaps = Array.from({ length }, () => [0]);
    this.values = Array.from({ length }, () => [0]);
  }

  set(index: number, val: number): void {
    const snaps = this.snaps[index];
    const values = this.values[index];
    if (snaps[snaps.length - 1] === this.snapId) {
      values[values.length - 1] = val; // several writes in one snap: keep the last
    } else {
      snaps.push(this.snapId);
      values.push(val);
    }
  }

  snap(): number {
    return this.snapId++;
  }

  get(index: number, snapId: number): number {
    // Last change made at or before snapId: binary search for the last snap <= snapId.
    const snaps = this.snaps[index];
    let lo = 0;
    let hi = snaps.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (snaps[mid] <= snapId) lo = mid;
      else hi = mid - 1;
    }
    return this.values[index][lo];
  }
}
