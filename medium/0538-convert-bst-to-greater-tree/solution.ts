import { TreeNode } from "../../tools/ts/structures";

export function convertBST(root: TreeNode | null): TreeNode | null {
  // Reverse in-order (right, node, left) visits values from largest to smallest.
  let running = 0;
  const stack: TreeNode[] = [];
  let node = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.right;
    }
    node = stack.pop()!;
    running += node.val; // sum of every value >= this one
    node.val = running;
    node = node.left;
  }
  return root;
}
