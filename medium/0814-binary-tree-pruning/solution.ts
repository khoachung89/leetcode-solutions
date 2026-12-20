import { TreeNode } from "../../tools/ts/structures";

export function pruneTree(root: TreeNode | null): TreeNode | null {
  // Post-order: prune the children first, then decide about this node.
  if (!root) return null;
  root.left = pruneTree(root.left);
  root.right = pruneTree(root.right);
  if (root.val === 0 && !root.left && !root.right) return null; // no 1 below
  return root;
}
