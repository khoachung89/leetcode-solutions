import { ListNode } from "../../tools/ts/structures";

export function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null; // head of the part already reversed
  let cur = head; // first node of the part still to reverse
  while (cur) {
    const nxt: ListNode | null = cur.next; // remember the rest before cutting the link
    cur.next = prev;
    prev = cur;
    cur = nxt;
  }
  return prev;
}
