import { TreeNode } from "../../tools/ts/structures";

export function kthSmallest(root: TreeNode | null, k: number): number {
  // Iterative in-order traversal visits BST values in ascending order.
  const stack: TreeNode[] = [];
  let node = root;
  while (true) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    const top = stack.pop()!;
    if (--k === 0) return top.val;
    node = top.right;
  }
}
