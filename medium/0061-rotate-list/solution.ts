import { ListNode } from "../../tools/ts/structures";

export function rotateRight(head: ListNode | null, k: number): ListNode | null {
  if (!head || !head.next) return head;
  // Find the length and the last node.
  let length = 1;
  let tail: ListNode = head;
  while (tail.next) {
    tail = tail.next;
    length++;
  }
  k %= length;
  if (k === 0) return head;
  // The new tail is length - k - 1 steps from the head.
  let newTail: ListNode = head;
  for (let i = 0; i < length - k - 1; i++) newTail = newTail.next!;
  const newHead = newTail.next;
  newTail.next = null;
  tail.next = head;
  return newHead;
}
