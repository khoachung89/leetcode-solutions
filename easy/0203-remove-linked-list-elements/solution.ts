import { ListNode } from "../../tools/ts/structures";

export function removeElements(head: ListNode | null, val: number): ListNode | null {
  const dummy = new ListNode(0, head); // a node before the head, so removing the head is not a special case
  let prev = dummy;
  while (prev.next) {
    if (prev.next.val === val) {
      prev.next = prev.next.next; // unlink; stay on prev to check the new next node
    } else {
      prev = prev.next;
    }
  }
  return dummy.next;
}
