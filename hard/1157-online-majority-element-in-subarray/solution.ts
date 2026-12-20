function lowerBound(a: number[], x: number): number {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function merge(c1: number, k1: number, c2: number, k2: number): [number, number] {
  if (c1 === c2) return [c1, k1 + k2];
  return k1 >= k2 ? [c1, k1 - k2] : [c2, k2 - k1];
}

export class MajorityChecker {
  private n: number;
  private arr: number[];
  private pos = new Map<number, number[]>(); // value -> sorted positions
  private cand: number[]; // segment tree of Boyer-Moore pairs
  private cnt: number[];

  constructor(arr: number[]) {
    this.n = arr.length;
    this.arr = arr;
    arr.forEach((v, i) => {
      if (!this.pos.has(v)) this.pos.set(v, []);
      this.pos.get(v)!.push(i);
    });
    this.cand = new Array(4 * this.n).fill(0);
    this.cnt = new Array(4 * this.n).fill(0);
    this.build(1, 0, this.n - 1);
  }

  private build(node: number, lo: number, hi: number): void {
    if (lo === hi) {
      this.cand[node] = this.arr[lo];
      this.cnt[node] = 1;
      return;
    }
    const mid = (lo + hi) >> 1;
    this.build(2 * node, lo, mid);
    this.build(2 * node + 1, mid + 1, hi);
    const [c, k] = merge(this.cand[2 * node], this.cnt[2 * node], this.cand[2 * node + 1], this.cnt[2 * node + 1]);
    this.cand[node] = c;
    this.cnt[node] = k;
  }

  private queryTree(node: number, lo: number, hi: number, l: number, r: number): [number, number] {
    if (l <= lo && hi <= r) return [this.cand[node], this.cnt[node]];
    const mid = (lo + hi) >> 1;
    if (r <= mid) return this.queryTree(2 * node, lo, mid, l, r);
    if (l > mid) return this.queryTree(2 * node + 1, mid + 1, hi, l, r);
    const a = this.queryTree(2 * node, lo, mid, l, r);
    const b = this.queryTree(2 * node + 1, mid + 1, hi, l, r);
    return merge(a[0], a[1], b[0], b[1]);
  }

  query(left: number, right: number, threshold: number): number {
    const c = this.queryTree(1, 0, this.n - 1, left, right)[0];
    const p = this.pos.get(c)!;
    // The vote only proposes a candidate; verify its real count.
    const count = lowerBound(p, right + 1) - lowerBound(p, left);
    return count >= threshold ? c : -1;
  }
}
