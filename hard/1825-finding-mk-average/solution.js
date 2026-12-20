const MAXV = 100000; // values are 1..1e5
let LOG = 1;
while (LOG * 2 <= MAXV) LOG *= 2;

class MKAverage {
  /**
   * @param {number} m
   * @param {number} k
   */
  constructor(m, k) {
    this.m = m;
    this.k = k;
    // The last m values as a ring buffer.
    this.ring = new Array(m).fill(0);
    this.added = 0;
    // Two Fenwick trees indexed by value: how many window elements have each value, and their sum.
    // Sums stay below 1e10, far inside the exact range of doubles.
    this.cnt = new Array(MAXV + 1).fill(0);
    this.tot = new Array(MAXV + 1).fill(0);
  }

  update(v, c) {
    for (let i = v; i <= MAXV; i += i & -i) {
      this.cnt[i] += c;
      this.tot[i] += c * v;
    }
  }

  // Sum of the t smallest window elements: walk down the Fenwick tree to the
  // largest value prefix holding fewer than t elements, then add copies of the next value.
  smallestSum(t) {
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

  /**
   * @param {number} num
   * @return {void}
   */
  addElement(num) {
    const slot = this.added % this.m;
    if (this.added >= this.m) this.update(this.ring[slot], -1);
    this.ring[slot] = num;
    this.update(num, 1);
    this.added++;
  }

  /**
   * @return {number}
   */
  calculateMKAverage() {
    if (this.added < this.m) return -1;
    const middle = this.smallestSum(this.m - this.k) - this.smallestSum(this.k);
    return Math.floor(middle / (this.m - 2 * this.k));
  }
}

module.exports = { MKAverage };
