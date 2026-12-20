import { ListNode } from "../../tools/ts/structures";

export function reverseEvenLengthGroups(head: ListNode | null): ListNode | null {
  let prev = head; // the first group (one node) is never reversed
  let size = 2;
  while (prev && prev.next) {
    // count the nodes of this group (the last group may be short)
    let count = 0;
    let node: ListNode | null = prev.next;
    while (node && count < size) {
      count++;
      node = node.next;
    }
    const first: ListNode = prev.next;
    if (count % 2 === 0) {
      // reverse `count` nodes, hooking the last one to the node after the group
      let p: ListNode | null = node;
      let c: ListNode | null = first;
      for (let i = 0; i < count; i++) {
        const next: ListNode | null = c!.next;
        c!.next = p;
        p = c;
        c = next;
      }
      prev.next = p;
      prev = first; // the old first node is now the group's tail
    } else {
      for (let i = 0; i < count; i++) prev = prev!.next;
    }
    size++;
  }
  return head;
}
