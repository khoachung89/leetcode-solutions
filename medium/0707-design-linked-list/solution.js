class LinkNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

class MyLinkedList {
  constructor() {
    this.dummy = new LinkNode(); // sentinel before index 0, so inserting at the front is not a special case
    this.size = 0;
  }

  /** Node just before position `index` (the sentinel for index 0). */
  before(index) {
    let node = this.dummy;
    for (let i = 0; i < index; i++) node = node.next;
    return node;
  }

  /**
   * @param {number} index
   * @return {number}
   */
  get(index) {
    if (index < 0 || index >= this.size) return -1;
    return this.before(index).next.val;
  }

  /**
   * @param {number} val
   * @return {void}
   */
  addAtHead(val) {
    this.addAtIndex(0, val);
  }

  /**
   * @param {number} val
   * @return {void}
   */
  addAtTail(val) {
    this.addAtIndex(this.size, val);
  }

  /**
   * @param {number} index
   * @param {number} val
   * @return {void}
   */
  addAtIndex(index, val) {
    if (index < 0 || index > this.size) return; // index == size means append
    const prev = this.before(index);
    prev.next = new LinkNode(val, prev.next);
    this.size++;
  }

  /**
   * @param {number} index
   * @return {void}
   */
  deleteAtIndex(index) {
    if (index < 0 || index >= this.size) return;
    const prev = this.before(index);
    prev.next = prev.next.next;
    this.size--;
  }
}

module.exports = { MyLinkedList };
