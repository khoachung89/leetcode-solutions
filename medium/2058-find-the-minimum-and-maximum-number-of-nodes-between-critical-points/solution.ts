import { ListNode } from "../../tools/ts/structures";

export function nodesBetweenCriticalPoints(head: ListNode | null): number[] {
  let first = -1;
  let last = -1;
  let minGap = Infinity;
  let prev = head;
  let cur = head ? head.next : null;
  let index = 1;
  while (prev && cur && cur.next) {
    const nxt: ListNode = cur.next;
    if ((cur.val > prev.val && cur.val > nxt.val) || (cur.val < prev.val && cur.val < nxt.val)) {
      if (first === -1) first = index;
      else minGap = Math.min(minGap, index - last);
      last = index;
    }
    prev = cur;
    cur = nxt;
    index++;
  }
  if (first === last) return [-1, -1];
  return [minGap, last - first];
}
