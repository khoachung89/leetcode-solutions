export class MyStack {
  // One queue (push at the back, shift from the front) whose front is always the top of the stack.
  private q: number[] = [];

  push(x: number): void {
    this.q.push(x);
    // Rotate the older items behind x so x comes out first.
    for (let i = 0; i < this.q.length - 1; i++) this.q.push(this.q.shift()!);
  }

  pop(): number {
    return this.q.shift()!;
  }

  top(): number {
    return this.q[0];
  }

  empty(): boolean {
    return this.q.length === 0;
  }
}
