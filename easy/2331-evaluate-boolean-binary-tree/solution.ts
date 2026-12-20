import { TreeNode } from "../../tools/ts/structures";

export function evaluateTree(root: TreeNode | null): boolean {
  if (!root!.left) return root!.val === 1; // full binary tree: no left child means a leaf
  const left = evaluateTree(root!.left);
  const right = evaluateTree(root!.right);
  return root!.val === 2 ? left || right : left && right;
}
