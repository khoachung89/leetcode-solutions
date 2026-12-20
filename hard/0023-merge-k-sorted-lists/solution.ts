import { ListNode } from "../../tools/ts/structures";

function merge(a: ListNode | null, b: ListNode | null): ListNode | null {
  const dummy = new ListNode();
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a ?? b;
  return dummy.next;
}

export function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  if (lists.length === 0) return null;
  const work = lists.slice();
  // Merge neighbours at distance 1, 2, 4, ... until everything is in work[0].
  for (let step = 1; step < work.length; step *= 2) {
    for (let i = 0; i + step < work.length; i += step * 2) {
      work[i] = merge(work[i], work[i + step]);
    }
  }
  return work[0];
}
