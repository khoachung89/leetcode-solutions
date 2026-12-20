import { ListNode } from "../../tools/ts/structures";

export function deleteNode(node: ListNode): void {
  // We cannot reach the previous node, so become the next node and unlink it instead.
  const next = node.next!;
  node.val = next.val;
  node.next = next.next;
}
