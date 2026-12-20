import { ListNode } from "../../tools/ts/structures";

export function mergeNodes(head: ListNode | null): ListNode | null {
  const dummy = new ListNode();
  let tail = dummy;
  let total = 0;
  for (let node = head!.next; node; node = node.next) {
    if (node.val === 0) {
      tail.next = new ListNode(total);
      tail = tail.next;
      total = 0;
    } else {
      total += node.val;
    }
  }
  return dummy.next;
}
