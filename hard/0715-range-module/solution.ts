// First index whose value is >= x (strict = false) or > x (strict = true) in a sorted array.
function bound(arr: number[], x: number, strict: boolean): number {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] < x || (strict && arr[mid] === x)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

export class RangeModule {
  // Tracked numbers as sorted, disjoint, non-touching half-open intervals [starts[i], ends[i]).
  private starts: number[] = [];
  private ends: number[] = [];

  addRange(left: number, right: number): void {
    // Intervals i .. j-1 overlap or touch [left, right): end >= left and start <= right.
    const i = bound(this.ends, left, false);
    const j = bound(this.starts, right, true);
    if (i < j) {
      left = Math.min(left, this.starts[i]);
      right = Math.max(right, this.ends[j - 1]);
    }
    this.starts.splice(i, j - i, left);
    this.ends.splice(i, j - i, right);
  }

  queryRange(left: number, right: number): boolean {
    // The only candidate is the last interval starting at or before left.
    const i = bound(this.starts, left, true) - 1;
    return i >= 0 && this.ends[i] >= right;
  }

  removeRange(left: number, right: number): void {
    // Intervals i .. j-1 really overlap [left, right): end > left and start < right.
    const i = bound(this.ends, left, true);
    const j = bound(this.starts, right, false);
    if (i >= j) return;
    const newStarts: number[] = [];
    const newEnds: number[] = [];
    if (this.starts[i] < left) {
      // keep the part sticking out on the left
      newStarts.push(this.starts[i]);
      newEnds.push(left);
    }
    if (this.ends[j - 1] > right) {
      // keep the part sticking out on the right
      newStarts.push(right);
      newEnds.push(this.ends[j - 1]);
    }
    this.starts.splice(i, j - i, ...newStarts);
    this.ends.splice(i, j - i, ...newEnds);
  }
}
