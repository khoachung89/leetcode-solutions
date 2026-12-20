import { MultilevelNode } from "../../tools/ts/structures"; // LeetCode calls this class _Node

export function flatten(head: MultilevelNode | null): MultilevelNode | null {
  for (let node = head; node; node = node.next) {
    // deeper children are met (and spliced) as the walk reaches them
    if (!node.child) continue;
    const child: MultilevelNode = node.child;
    let tail = child;
    while (tail.next) tail = tail.next; // the last node of the child's level
    // Splice the child's level between node and node.next.
    tail.next = node.next;
    if (node.next) node.next.prev = tail;
    node.next = child;
    child.prev = node;
    node.child = null;
  }
  return head;
}
