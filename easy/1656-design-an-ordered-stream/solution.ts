export class OrderedStream {
  private slots: (string | null)[];
  private ptr = 1;

  constructor(n: number) {
    this.slots = new Array<string | null>(n + 1).fill(null); // 1-based; slots[0] unused
  }

  insert(idKey: number, value: string): string[] {
    this.slots[idKey] = value;
    const chunk: string[] = [];
    while (this.ptr < this.slots.length && this.slots[this.ptr] !== null) {
      chunk.push(this.slots[this.ptr] as string);
      this.ptr++;
    }
    return chunk;
  }
}
