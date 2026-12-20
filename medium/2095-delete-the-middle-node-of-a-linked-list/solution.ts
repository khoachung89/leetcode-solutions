import { ListNode } from "../../tools/ts/structures";

export function deleteMiddle(head: ListNode | null): ListNode | null {
  if (!head || !head.next) return null;
  // fast starts two steps ahead, so slow stops just before the middle.
  let slow: ListNode = head;
  let fast: ListNode | null = head.next.next;
  while (fast && fast.next) {
    slow = slow.next!;
    fast = fast.next.next;
  }
  slow.next = slow.next!.next;
  return head;
}
