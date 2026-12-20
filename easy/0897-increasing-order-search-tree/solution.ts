import { TreeNode } from "../../tools/ts/structures";

export function increasingBST(root: TreeNode | null): TreeNode | null {
  const dummy = new TreeNode(0);
  let tail = dummy; // last node placed on the right-leaning chain
  const stack: TreeNode[] = [];
  let node = root;
  // Iterative in-order traversal: nodes come out in increasing order.
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    const cur = stack.pop()!;
    cur.left = null; // its left subtree is already on the chain
    tail.right = cur;
    tail = cur;
    node = cur.right;
  }
  return dummy.right;
}
