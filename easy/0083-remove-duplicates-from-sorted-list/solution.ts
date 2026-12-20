import { ListNode } from "../../tools/ts/structures";

export function deleteDuplicates(head: ListNode | null): ListNode | null {
  let node = head;
  while (node && node.next) {
    if (node.next.val === node.val) node.next = node.next.next; // unlink the copy, stay on node
    else node = node.next;
  }
  return head;
}
