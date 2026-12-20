export class LUPrefix {
  private uploaded: Uint8Array;
  private prefix = 0;

  constructor(n: number) {
    this.uploaded = new Uint8Array(n + 2); // index 0 unused, n + 1 is a sentinel
  }

  upload(video: number): void {
    this.uploaded[video] = 1;
    while (this.uploaded[this.prefix + 1]) this.prefix++;
  }

  longest(): number {
    return this.prefix;
  }
}
