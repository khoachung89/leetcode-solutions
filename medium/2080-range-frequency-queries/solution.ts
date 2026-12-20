export class RangeFreqQuery {
  // value -> sorted list of the indexes where it occurs
  private pos = new Map<number, number[]>();

  constructor(arr: number[]) {
    arr.forEach((x, i) => {
      let list = this.pos.get(x);
      if (!list) this.pos.set(x, (list = []));
      list.push(i);
    });
  }

  query(left: number, right: number, value: number): number {
    const idx = this.pos.get(value);
    if (!idx) return 0;
    return lowerBound(idx, right + 1) - lowerBound(idx, left);
  }
}

// first position in sorted a whose item is >= target
function lowerBound(a: number[], target: number): number {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
