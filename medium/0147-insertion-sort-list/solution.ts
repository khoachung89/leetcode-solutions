import { ListNode } from "../../tools/ts/structures";

export function insertionSortList(head: ListNode | null): ListNode | null {
  const dummy = new ListNode(0, head);
  let last = head; // last node of the sorted prefix
  while (last && last.next) {
    const cur: ListNode = last.next;
    if (cur.val >= last.val) {
      last = cur; // already in place, the sorted prefix just grows
      continue;
    }
    last.next = cur.next; // unlink cur
    let prev = dummy;
    while (prev.next!.val <= cur.val) prev = prev.next!;
    cur.next = prev.next;
    prev.next = cur;
  }
  return dummy.next;
}
