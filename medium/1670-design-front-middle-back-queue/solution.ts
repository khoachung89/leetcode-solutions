// A double-ended queue with O(1) operations at both ends: items live in a Map
// under consecutive integer keys head .. tail - 1.
class Deque {
  private data = new Map<number, number>();
  private head = 0;
  private tail = 0;

  get size(): number {
    return this.tail - this.head;
  }
  pushFront(v: number): void {
    this.data.set(--this.head, v);
  }
  pushBack(v: number): void {
    this.data.set(this.tail++, v);
  }
  popFront(): number {
    const v = this.data.get(this.head)!;
    this.data.delete(this.head++);
    return v;
  }
  popBack(): number {
    const v = this.data.get(--this.tail)!;
    this.data.delete(this.tail);
    return v;
  }
}

export class FrontMiddleBackQueue {
  // left holds the first floor(n/2) items, right the remaining ceil(n/2).
  private left = new Deque();
  private right = new Deque();

  private balance(): void {
    if (this.left.size > this.right.size) this.right.pushFront(this.left.popBack());
    else if (this.right.size > this.left.size + 1) this.left.pushBack(this.right.popFront());
  }

  pushFront(val: number): void {
    this.left.pushFront(val);
    this.balance();
  }

  pushMiddle(val: number): void {
    if (this.left.size === this.right.size) this.right.pushFront(val);
    else this.left.pushBack(val);
  }

  pushBack(val: number): void {
    this.right.pushBack(val);
    this.balance();
  }

  popFront(): number {
    if (this.right.size === 0) return -1;
    const val = this.left.size > 0 ? this.left.popFront() : this.right.popFront();
    this.balance();
    return val;
  }

  popMiddle(): number {
    if (this.right.size === 0) return -1;
    if (this.left.size === this.right.size) return this.left.popBack();
    return this.right.popFront();
  }

  popBack(): number {
    if (this.right.size === 0) return -1;
    const val = this.right.popBack();
    this.balance();
    return val;
  }
}
