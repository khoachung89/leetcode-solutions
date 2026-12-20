export class TreeAncestor {
  private levels: number;
  private up: number[][]; // up[j][v]: ancestor 2^j steps above v, or -1

  constructor(n: number, parent: number[]) {
    this.levels = Math.max(1, 32 - Math.clz32(n));
    this.up = [parent.slice()];
    for (let j = 1; j < this.levels; j++) {
      const prev = this.up[j - 1];
      const row: number[] = new Array(n);
      for (let v = 0; v < n; v++) row[v] = prev[v] === -1 ? -1 : prev[prev[v]];
      this.up.push(row);
    }
  }

  getKthAncestor(node: number, k: number): number {
    for (let j = 0; k && node !== -1; j++, k >>>= 1) {
      if (j >= this.levels) return -1; // k is larger than any possible depth
      if (k & 1) node = this.up[j][node]; // take the jump for this set bit of k
    }
    return node;
  }
}
