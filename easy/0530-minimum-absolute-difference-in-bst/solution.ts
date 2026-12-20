import { TreeNode } from "../../tools/ts/structures";

export function getMinimumDifference(root: TreeNode | null): number {
  // In-order traversal of a BST visits values in sorted order,
  // so the closest pair is always two consecutive visited values.
  let best = Infinity;
  let prev: number | null = null;
  const stack: TreeNode[] = [];
  let node: TreeNode | null = root;
  while (stack.length || node) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop()!;
    if (prev !== null) best = Math.min(best, node.val - prev);
    prev = node.val;
    node = node.right;
  }
  return best;
}
