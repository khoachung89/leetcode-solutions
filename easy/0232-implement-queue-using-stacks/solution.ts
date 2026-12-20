export class MyQueue {
  private inbox: number[] = []; // new items are pushed here
  private outbox: number[] = []; // items waiting to leave, oldest on top

  push(x: number): void {
    this.inbox.push(x);
  }

  private shift(): void {
    // Only refill when the outbox is empty, so every item is moved at most once.
    if (this.outbox.length === 0) {
      while (this.inbox.length) this.outbox.push(this.inbox.pop()!);
    }
  }

  pop(): number {
    this.shift();
    return this.outbox.pop()!;
  }

  peek(): number {
    this.shift();
    return this.outbox[this.outbox.length - 1];
  }

  empty(): boolean {
    return this.inbox.length === 0 && this.outbox.length === 0;
  }
}
