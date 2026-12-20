export class TextEditor {
  private left: string[] = []; // characters before the cursor, last item is next to the cursor
  private right: string[] = []; // characters after the cursor, last item is next to the cursor

  addText(text: string): void {
    for (const ch of text) this.left.push(ch);
  }

  deleteText(k: number): number {
    const d = Math.min(k, this.left.length);
    this.left.length -= d;
    return d;
  }

  cursorLeft(k: number): string {
    for (let i = Math.min(k, this.left.length); i > 0; i--) this.right.push(this.left.pop()!);
    return this.tail();
  }

  cursorRight(k: number): string {
    for (let i = Math.min(k, this.right.length); i > 0; i--) this.left.push(this.right.pop()!);
    return this.tail();
  }

  private tail(): string {
    return this.left.slice(Math.max(0, this.left.length - 10)).join("");
  }
}
