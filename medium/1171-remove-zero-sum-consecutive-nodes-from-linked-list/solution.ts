import { ListNode } from "../../tools/ts/structures";

export function removeZeroSumSublists(head: ListNode | null): ListNode | null {
  const dummy = new ListNode(0, head);
  // Pass 1: for each prefix sum, remember the LAST node at which it occurs.
  const last = new Map<number, ListNode>();
  let total = 0;
  for (let node: ListNode | null = dummy; node; node = node.next) {
    total += node.val;
    last.set(total, node);
  }
  // Pass 2: from each node jump past everything up to the last node with the same prefix sum;
  // the skipped stretch sums to zero.
  total = 0;
  for (let node: ListNode | null = dummy; node; node = node.next) {
    total += node.val;
    node.next = last.get(total)!.next;
  }
  return dummy.next;
}
