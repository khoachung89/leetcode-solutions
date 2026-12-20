import { ListNode } from "../../tools/ts/structures";

export function getIntersectionNode(headA: ListNode | null, headB: ListNode | null): ListNode | null {
  // Each pointer walks its own list, then the other one. Both travel lenA + lenB nodes,
  // so they reach the shared node together (or both reach null when the lists never meet).
  let a = headA;
  let b = headB;
  while (a !== b) {
    a = a ? a.next : headB;
    b = b ? b.next : headA;
  }
  return a;
}
