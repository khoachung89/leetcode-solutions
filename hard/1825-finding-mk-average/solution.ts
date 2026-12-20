const MAXV = 100000; // values are 1..1e5
let LOG = 1;
while (LOG * 2 <= MAXV) LOG *= 2;

export class MKAverage {
  private m: number;
  private k: number;
  // The last m values as a ring buffer.
  private ring: number[];
  private added = 0;
  // Two Fenwick trees indexed by value: how many window elements have each value, and their sum.
  // Sums stay below 1e10, far inside the exact range of doubles.
  private cnt: number[] = new Array(MAXV + 1).fill(0);
  private tot: number[] = new Array(MAXV + 1).fill(0);

  constructor(m: number, k: number) {
    this.m = m;
    this.k = k;
    this.ring = new Array(m).fill(0);
  }

  private update(v: number, c: number): void {
    for (let i = v; i <= MAXV; i += i & -i) {
      this.cnt[i] += c;
      this.tot[i] += c * v;
    }
  }

  // Sum of the t smallest window elements: walk down the Fenwick tree to the
  // largest value prefix holding fewer than t elements, then add copies of the next value.
  private smallestSum(t: number): number {
    let pos = 0;
    let total = 0;
    for (let step = LOG; step > 0; step >>= 1) {
      const nxt = pos + step;
      if (nxt <= MAXV && this.cnt[nxt] < t) {
        pos = nxt;
        t -= this.cnt[nxt];
        total += this.tot[nxt];
      }
    }
    return total + t * (pos + 1);
  }

  addElement(num: number): void {
    const slot = this.added % this.m;
    if (this.added >= this.m) this.update(this.ring[slot], -1);
    this.ring[slot] = num;
    this.update(num, 1);
    this.added++;
  }

  calculateMKAverage(): number {
    if (this.added < this.m) return -1;
    const middle = this.smallestSum(this.m - this.k) - this.smallestSum(this.k);
    return Math.floor(middle / (this.m - 2 * this.k));
  }
}
