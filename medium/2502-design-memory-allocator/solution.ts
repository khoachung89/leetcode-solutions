export class Allocator {
  // mem[i] = id of the block that owns unit i, 0 when free
  private mem: number[];

  constructor(n: number) {
    this.mem = new Array<number>(n).fill(0);
  }

  allocate(size: number, mID: number): number {
    let run = 0;
    for (let i = 0; i < this.mem.length; i++) {
      run = this.mem[i] === 0 ? run + 1 : 0;
      if (run === size) {
        const start = i - size + 1;
        for (let j = start; j <= i; j++) this.mem[j] = mID;
        return start;
      }
    }
    return -1;
  }

  freeMemory(mID: number): number {
    let freed = 0;
    for (let i = 0; i < this.mem.length; i++) {
      if (this.mem[i] === mID) {
        this.mem[i] = 0;
        freed++;
      }
    }
    return freed;
  }
}
