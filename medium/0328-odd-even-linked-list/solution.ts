import { ListNode } from "../../tools/ts/structures";

export function oddEvenList(head: ListNode | null): ListNode | null {
  if (!head) return head;
  let odd: ListNode = head;
  let even: ListNode | null = head.next;
  const evenHead = even;
  while (even && even.next) {
    odd.next = even.next; // next odd-position node
    odd = odd.next;
    even.next = odd.next; // next even-position node
    even = even.next;
  }
  odd.next = evenHead;
  return head;
}
