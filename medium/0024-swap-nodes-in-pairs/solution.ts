import { ListNode } from "../../tools/ts/structures";

export function swapPairs(head: ListNode | null): ListNode | null {
  const dummy = new ListNode(0, head);
  let prev = dummy;
  while (prev.next && prev.next.next) {
    const first: ListNode = prev.next;
    const second: ListNode = prev.next.next;
    // prev -> first -> second -> rest  becomes  prev -> second -> first -> rest
    first.next = second.next;
    second.next = first;
    prev.next = second;
    prev = first; // first is now the tail of the swapped pair
  }
  return dummy.next;
}
