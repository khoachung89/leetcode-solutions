import { ListNode } from "../../tools/ts/structures";

export function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  // the most significant digit comes first, so read digits onto stacks
  const s1: number[] = [];
  const s2: number[] = [];
  for (; l1; l1 = l1.next) s1.push(l1.val);
  for (; l2; l2 = l2.next) s2.push(l2.val);
  let head: ListNode | null = null;
  let carry = 0;
  while (s1.length || s2.length || carry) {
    const total = carry + (s1.length ? s1.pop()! : 0) + (s2.length ? s2.pop()! : 0);
    carry = Math.floor(total / 10);
    head = new ListNode(total % 10, head); // build the result from its last digit, prepending
  }
  return head;
}
