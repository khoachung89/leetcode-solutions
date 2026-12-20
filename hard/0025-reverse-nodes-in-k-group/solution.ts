import { ListNode } from "../../tools/ts/structures";

export function reverseKGroup(head: ListNode | null, k: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let groupPrev: ListNode = dummy; // node just before the current group
  while (true) {
    // Find the k-th node of this group; stop if fewer than k remain.
    let kth: ListNode | null = groupPrev;
    for (let i = 0; i < k; i++) {
      kth = kth.next;
      if (!kth) return dummy.next;
    }
    const groupNext: ListNode | null = kth.next;
    // Reverse the group in place, pointing its first node at groupNext.
    let prev: ListNode | null = groupNext;
    let cur: ListNode | null = groupPrev.next;
    while (cur !== groupNext) {
      const next: ListNode | null = cur!.next;
      cur!.next = prev;
      prev = cur;
      cur = next;
    }
    const first: ListNode = groupPrev.next!; // old first node, now the group's tail
    groupPrev.next = kth; // kth is the group's new head
    groupPrev = first;
  }
}
