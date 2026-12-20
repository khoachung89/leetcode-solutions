import { ListNode } from "../../tools/ts/structures";

export function middleNode(head: ListNode | null): ListNode | null {
  // fast moves two steps per slow step; when fast runs out, slow is in the middle
  // (the second middle node for an even length).
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
  }
  return slow;
}
