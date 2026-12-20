// first index whose value is >= x (strict: > x)
function lowerBound(arr: number[], x: number, strict: boolean): number {
  let lo = 0, hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] < x || (strict && arr[mid] === x)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

export class CountIntervals {
  // disjoint intervals sorted by start; ends are then sorted too
  private starts: number[] = [];
  private ends: number[] = [];
  private total = 0;

  add(left: number, right: number): void {
    const i = lowerBound(this.ends, left, false); // first interval that ends at or after left
    const j = lowerBound(this.starts, right, true); // first interval that starts after right
    if (i < j) { // intervals i..j-1 overlap [left, right]: merge them
      left = Math.min(left, this.starts[i]);
      right = Math.max(right, this.ends[j - 1]);
      for (let k = i; k < j; k++) this.total -= this.ends[k] - this.starts[k] + 1;
    }
    this.starts.splice(i, j - i, left);
    this.ends.splice(i, j - i, right);
    this.total += right - left + 1;
  }

  count(): number {
    return this.total;
  }
}
