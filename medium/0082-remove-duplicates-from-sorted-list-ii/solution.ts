import { ListNode } from "../../tools/ts/structures";

export function deleteDuplicates(head: ListNode | null): ListNode | null {
  const dummy = new ListNode(0, head);
  let prev: ListNode = dummy; // last node known to be kept
  while (prev.next) {
    let node: ListNode | null = prev.next;
    if (node.next && node.next.val === node.val) {
      // skip the whole run of this value
      const value = node.val;
      while (node && node.val === value) node = node.next;
      prev.next = node;
    } else {
      prev = node;
    }
  }
  return dummy.next;
}
