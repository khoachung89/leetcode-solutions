import { ListNode } from "../../tools/ts/structures";

function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

export function insertGreatestCommonDivisors(head: ListNode | null): ListNode | null {
  let node = head;
  while (node && node.next) {
    const nxt: ListNode = node.next;
    // Splice a new node between the pair, then jump past it.
    node.next = new ListNode(gcd(node.val, nxt.val), nxt);
    node = nxt;
  }
  return head;
}
