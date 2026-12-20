/**
 * NestedInteger interface (tools/js/structures.js, as on LeetCode):
 *   isInteger(): boolean, getInteger(): number | null, getList(): NestedInteger[] | null
 */
class NestedIterator {
  /**
   * @param {NestedInteger[]} nestedList
   */
  constructor(nestedList) {
    // A depth-first walk paused between items: each frame is [list, index of its next item].
    this.stack = [[nestedList, 0]];
  }

  /** @return {boolean} */
  hasNext() {
    // Advance until the top frame points at an integer, or nothing is left.
    while (this.stack.length > 0) {
      const frame = this.stack[this.stack.length - 1];
      const [items, i] = frame;
      if (i === items.length) this.stack.pop(); // this list is finished
      else if (items[i].isInteger()) return true;
      else {
        frame[1]++; // step past the inner list, then walk into it
        this.stack.push([items[i].getList(), 0]);
      }
    }
    return false;
  }

  /** @return {number} */
  next() {
    this.hasNext(); // moves the top frame onto an integer (LeetCode calls hasNext first anyway)
    const frame = this.stack[this.stack.length - 1];
    return frame[0][frame[1]++].getInteger();
  }
}

module.exports = { NestedIterator };
