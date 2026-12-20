export class FrequencyTracker {
  private count = new Map<number, number>(); // number -> how many times it is stored
  private freq = new Map<number, number>(); // frequency f -> how many numbers are stored exactly f times

  private move(number: number, delta: number): void {
    const old = this.count.get(number) ?? 0;
    const now = old + delta;
    if (old) this.freq.set(old, this.freq.get(old)! - 1);
    if (now) this.freq.set(now, (this.freq.get(now) ?? 0) + 1);
    this.count.set(number, now);
  }

  add(number: number): void {
    this.move(number, 1);
  }

  deleteOne(number: number): void {
    if ((this.count.get(number) ?? 0) > 0) this.move(number, -1);
  }

  hasFrequency(frequency: number): boolean {
    return (this.freq.get(frequency) ?? 0) > 0;
  }
}
