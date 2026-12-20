import { ListNode } from "../../tools/ts/structures";

export function splitListToParts(head: ListNode | null, k: number): Array<ListNode | null> {
  let length = 0;
  for (let node = head; node; node = node.next) length++;
  const size = Math.floor(length / k);
  const extra = length % k; // the first `extra` parts get one more node

  const parts: Array<ListNode | null> = [];
  let node = head;
  for (let i = 0; i < k; i++) {
    parts.push(node);
    const partLen = size + (i < extra ? 1 : 0);
    for (let j = 0; j < partLen - 1; j++) node = node!.next;
    if (node && partLen > 0) {
      const next: ListNode | null = node.next;
      node.next = null;
      node = next;
    }
  }
  return parts;
}
