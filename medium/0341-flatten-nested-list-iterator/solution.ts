import { NestedInteger } from "../../tools/ts/structures"; // LeetCode's interface

type Frame = { items: NestedInteger[]; i: number };

export class NestedIterator {
  // A depth-first walk paused between items: each frame is a list and the index of its next item.
  private stack: Frame[];

  constructor(nestedList: NestedInteger[]) {
    this.stack = [{ items: nestedList, i: 0 }];
  }

  hasNext(): boolean {
    // Advance until the top frame points at an integer, or nothing is left.
    while (this.stack.length > 0) {
      const top = this.stack[this.stack.length - 1];
      if (top.i === top.items.length) this.stack.pop(); // this list is finished
      else if (top.items[top.i].isInteger()) return true;
      else {
        const inner = top.items[top.i++]; // step past the inner list, then walk into it
        this.stack.push({ items: inner.getList(), i: 0 });
      }
    }
    return false;
  }

  next(): number {
    this.hasNext(); // moves the top frame onto an integer (LeetCode calls hasNext first anyway)
    const top = this.stack[this.stack.length - 1];
    return top.items[top.i++].getInteger() as number;
  }
}
