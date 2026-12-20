import { ListNode } from "../../tools/ts/structures";

export function pairSum(head: ListNode | null): number {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
  }
  let prev: ListNode | null = null;
  while (slow) {
    const nxt: ListNode | null = slow.next;
    slow.next = prev;
    prev = slow;
    slow = nxt;
  }
  let best = 0;
  let a = head;
  let b = prev;
  while (b && a) {
    best = Math.max(best, a.val + b.val);
    a = a.next;
    b = b.next;
  }
  return best;
}
