import { ListNode } from "../../tools/ts/structures";

export function reorderList(head: ListNode | null): void {
  if (!head || !head.next) return;
  // 1. find the middle: slow stops at the end of the first half
  let slow: ListNode = head;
  let fast: ListNode = head;
  while (fast.next && fast.next.next) {
    slow = slow.next!;
    fast = fast.next.next;
  }
  // 2. cut off and reverse the second half
  let prev: ListNode | null = null;
  let cur: ListNode | null = slow.next;
  slow.next = null;
  while (cur) {
    const next: ListNode | null = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  // 3. weave the two halves together
  let first: ListNode | null = head;
  let second: ListNode | null = prev;
  while (first && second) {
    const firstNext: ListNode | null = first.next;
    const secondNext: ListNode | null = second.next;
    first.next = second;
    second.next = firstNext;
    first = firstNext;
    second = secondNext;
  }
}
