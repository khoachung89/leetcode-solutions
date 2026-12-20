import { TreeNode } from "../../tools/ts/structures";

export function findTilt(root: TreeNode | null): number {
  let total = 0;
  // Post-order: both child sums are known before the node's tilt is added.
  const subtreeSum = (node: TreeNode | null): number => {
    if (!node) return 0;
    const left = subtreeSum(node.left);
    const right = subtreeSum(node.right);
    total += Math.abs(left - right);
    return left + right + node.val;
  };
  subtreeSum(root);
  return total;
}
