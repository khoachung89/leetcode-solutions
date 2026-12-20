class LinkNode {
  constructor(public val: number = 0, public next: LinkNode | null = null) {}
}

export class MyLinkedList {
  private dummy = new LinkNode(); // sentinel before index 0, so inserting at the front is not a special case
  private size = 0;

  /** Node just before position `index` (the sentinel for index 0). */
  private before(index: number): LinkNode {
    let node = this.dummy;
    for (let i = 0; i < index; i++) node = node.next!;
    return node;
  }

  get(index: number): number {
    if (index < 0 || index >= this.size) return -1;
    return this.before(index).next!.val;
  }

  addAtHead(val: number): void {
    this.addAtIndex(0, val);
  }

  addAtTail(val: number): void {
    this.addAtIndex(this.size, val);
  }

  addAtIndex(index: number, val: number): void {
    if (index < 0 || index > this.size) return; // index == size means append
    const prev = this.before(index);
    prev.next = new LinkNode(val, prev.next);
    this.size++;
  }

  deleteAtIndex(index: number): void {
    if (index < 0 || index >= this.size) return;
    const prev = this.before(index);
    prev.next = prev.next!.next;
    this.size--;
  }
}
