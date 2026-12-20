class Solution {
  /**
   * @param {number[]} w
   */
  constructor(w) {
    // prefix[i] = w[0] + ... + w[i]: index i owns the tickets prefix[i-1] .. prefix[i]-1.
    this.prefix = [];
    let total = 0;
    for (const weight of w) {
      total += weight;
      this.prefix.push(total);
    }
  }

  /** @return {number} */
  pickIndex() {
    const p = this.prefix;
    const ticket = Math.floor(Math.random() * p[p.length - 1]); // uniform in 0 .. total-1
    // Binary search: first index whose running sum passes the ticket.
    let lo = 0;
    let hi = p.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (p[mid] > ticket) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  }
}

module.exports = { Solution };
