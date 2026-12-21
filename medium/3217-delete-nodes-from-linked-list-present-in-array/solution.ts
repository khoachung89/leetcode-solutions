import { ListNode } from "../../tools/ts/structures";

export function modifiedList(nums: number[], head: ListNode | null): ListNode | null {
  const remove = new Set(nums);
  const dummy = new ListNode(0, head); // a node before the head, so removing the head is not a special case
  let prev = dummy;
  while (prev.next) {
    if (remove.has(prev.next.val)) prev.next = prev.next.next; // unlink; stay on prev
    else prev = prev.next;
  }
  return dummy.next;
}
