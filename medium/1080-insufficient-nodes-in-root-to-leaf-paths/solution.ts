import { TreeNode } from "../../tools/ts/structures";

export function sufficientSubset(root: TreeNode | null, limit: number): TreeNode | null {
  // True when some root-to-leaf path through node reaches the limit.
  const keep = (node: TreeNode, above: number): boolean => {
    const total = above + node.val;
    if (!node.left && !node.right) return total >= limit;
    const leftOk = node.left !== null && keep(node.left, total);
    const rightOk = node.right !== null && keep(node.right, total);
    if (!leftOk) node.left = null;
    if (!rightOk) node.right = null;
    return leftOk || rightOk; // a node whose children are all cut is cut too
  };
  return root && keep(root, 0) ? root : null;
}
