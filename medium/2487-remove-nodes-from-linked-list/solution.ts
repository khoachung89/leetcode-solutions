import { ListNode } from "../../tools/ts/structures";

function reverse(node: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  while (node) {
    const next: ListNode | null = node.next;
    node.next = prev;
    prev = node;
    node = next;
  }
  return prev;
}

export function removeNodes(head: ListNode | null): ListNode | null {
  // Read from the right: a node survives iff it is >= every value after it,
  // i.e. >= the running maximum seen so far in reversed order.
  const rev = reverse(head)!;
  let keep = rev;
  let node = rev.next;
  while (node) {
    if (node.val >= keep.val) {
      keep.next = node;
      keep = node;
    }
    node = node.next;
  }
  keep.next = null;
  return reverse(rev);
}
