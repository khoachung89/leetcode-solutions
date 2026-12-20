import { ListNode } from "../../tools/ts/structures";

export function getDecimalValue(head: ListNode | null): number {
  let value = 0;
  while (head) {
    value = value * 2 + head.val; // shift left and append the next bit
    head = head.next;
  }
  return value;
}
