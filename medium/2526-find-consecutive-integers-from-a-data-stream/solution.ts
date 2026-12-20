export class DataStream {
  private value: number;
  private k: number;
  private run = 0; // length of the current streak of values equal to `value`

  constructor(value: number, k: number) {
    this.value = value;
    this.k = k;
  }

  consec(num: number): boolean {
    this.run = num === this.value ? this.run + 1 : 0;
    return this.run >= this.k;
  }
}
