import { TreeNode } from "../../tools/ts/structures";

export function hasPathSum(root: TreeNode | null, targetSum: number): boolean {
  // Each entry: a node and the amount still needed when we arrive at it.
  const stack: Array<[TreeNode, number]> = root ? [[root, targetSum]] : [];
  while (stack.length) {
    const [node, before] = stack.pop()!;
    const need = before - node.val;
    if (!node.left && !node.right && need === 0) return true;
    if (node.right) stack.push([node.right, need]);
    if (node.left) stack.push([node.left, need]);
  }
  return false;
}
