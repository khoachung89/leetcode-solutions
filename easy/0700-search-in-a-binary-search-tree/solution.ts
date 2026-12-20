import { TreeNode } from "../../tools/ts/structures";

export function searchBST(root: TreeNode | null, val: number): TreeNode | null {
  let node = root;
  // The BST order tells us which single side can hold val.
  while (node && node.val !== val) node = val < node.val ? node.left : node.right;
  return node; // the node itself, so its whole subtree comes with it
}
