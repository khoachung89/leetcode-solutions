export class FreqStack {
  private freq = new Map<number, number>(); // value -> how many copies are in the stack
  private group: number[][] = []; // group[f] = stack of values pushed when their count became f
  private maxFreq = 0;

  push(val: number): void {
    const f = (this.freq.get(val) ?? 0) + 1;
    this.freq.set(val, f);
    if (f > this.maxFreq) {
      this.maxFreq = f;
      this.group[f] = [];
    }
    this.group[f].push(val);
  }

  pop(): number {
    const top = this.group[this.maxFreq];
    const val = top.pop()!; // most recent among the most frequent
    this.freq.set(val, this.freq.get(val)! - 1);
    if (top.length === 0) this.maxFreq--;
    return val;
  }
}
