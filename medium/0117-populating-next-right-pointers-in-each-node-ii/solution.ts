import { TreeLinkNode } from "../../tools/ts/structures";

export function connect(root: TreeLinkNode | null): TreeLinkNode | null {
  let level = root;
  while (level) {
    // Build the next level as a linked list hanging from a dummy head.
    const dummy = new TreeLinkNode(0);
    let tail: TreeLinkNode = dummy;
    for (let node: TreeLinkNode | null = level; node; node = node.next) {
      if (node.left) {
        tail.next = node.left;
        tail = node.left;
      }
      if (node.right) {
        tail.next = node.right;
        tail = node.right;
      }
    }
    level = dummy.next;
  }
  return root;
}
