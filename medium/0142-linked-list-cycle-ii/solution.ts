import { ListNode } from "../../tools/ts/structures";

export function detectCycle(head: ListNode | null): ListNode | null {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) {
      // The head and the meeting point are equally far from the loop's entry.
      let finder = head!;
      while (finder !== slow) {
        finder = finder.next!;
        slow = slow!.next;
      }
      return finder;
    }
  }
  return null;
}
