export class CombinationIterator {
  private readonly chars: string;
  private readonly k: number;
  // idx holds the positions of the next combination to return (always increasing).
  private readonly idx: number[];
  private hasMore: boolean;

  constructor(characters: string, combinationLength: number) {
    this.chars = characters;
    this.k = combinationLength;
    this.idx = Array.from({ length: combinationLength }, (_, i) => i);
    this.hasMore = combinationLength <= characters.length;
  }

  next(): string {
    const result = this.idx.map((i) => this.chars[i]).join("");
    this.advance();
    return result;
  }

  hasNext(): boolean {
    return this.hasMore;
  }

  private advance(): void {
    const n = this.chars.length;
    const k = this.k;
    const idx = this.idx;
    // Find the rightmost position that can still move right.
    let i = k - 1;
    while (i >= 0 && idx[i] === n - k + i) i--;
    if (i < 0) {
      this.hasMore = false; // that was the last combination
      return;
    }
    idx[i]++;
    for (let j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1; // restart as low as possible
  }
}
