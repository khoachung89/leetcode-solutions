export class Solution {
  // Draw from the first `bound` numbers only; a blacklisted number below `bound`
  // is sent to an allowed number in the tail bound .. n-1.
  private bound: number;
  private remap = new Map<number, number>();

  constructor(n: number, blacklist: number[]) {
    this.bound = n - blacklist.length;
    const black = new Set(blacklist);
    let tail = n - 1;
    for (const b of blacklist) {
      if (b < this.bound) {
        while (black.has(tail)) tail--;
        this.remap.set(b, tail);
        tail--;
      }
    }
  }

  pick(): number {
    const x = Math.floor(Math.random() * this.bound);
    return this.remap.get(x) ?? x;
  }
}
