import { RandomListNode } from "../../tools/ts/structures";

export function copyRandomList(head: RandomListNode | null): RandomListNode | null {
  if (!head) return null;
  // 1. Weave: put each copy right after its original (A -> A' -> B -> B' ...).
  for (let node: RandomListNode | null = head; node; node = node.next!.next) {
    node.next = new RandomListNode(node.val, node.next, null);
  }
  // 2. The copy of X.random is X.random.next.
  for (let node: RandomListNode | null = head; node; node = node.next!.next) {
    if (node.random) node.next!.random = node.random.next;
  }
  // 3. Unweave: restore the original list and link the copies together.
  const newHead = head.next;
  for (let node: RandomListNode | null = head; node; node = node.next) {
    const copy: RandomListNode = node.next!;
    node.next = copy.next;
    copy.next = copy.next ? copy.next.next : null;
  }
  return newHead;
}
