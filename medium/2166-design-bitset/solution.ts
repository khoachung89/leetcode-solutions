export class Bitset {
  private bits: Uint8Array; // stored bits; the real bit is bits[i] ^ flipped
  private flipped = 0;
  private ones = 0; // number of real ones

  constructor(size: number) {
    this.bits = new Uint8Array(size);
  }

  fix(idx: number): void {
    if ((this.bits[idx] ^ this.flipped) === 0) {
      this.bits[idx] ^= 1;
      this.ones++;
    }
  }

  unfix(idx: number): void {
    if ((this.bits[idx] ^ this.flipped) === 1) {
      this.bits[idx] ^= 1;
      this.ones--;
    }
  }

  flip(): void {
    this.flipped ^= 1;
    this.ones = this.bits.length - this.ones;
  }

  all(): boolean {
    return this.ones === this.bits.length;
  }

  one(): boolean {
    return this.ones > 0;
  }

  count(): number {
    return this.ones;
  }

  toString(): string {
    let s = "";
    for (const b of this.bits) s += b ^ this.flipped ? "1" : "0";
    return s;
  }
}
