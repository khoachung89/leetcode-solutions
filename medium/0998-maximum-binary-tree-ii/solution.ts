import { TreeNode } from "../../tools/ts/structures";

export function insertIntoMaxTree(root: TreeNode | null, val: number): TreeNode | null {
  // val is appended at the end of the array, so it can only land on the right spine.
  if (root === null || val > root.val) return new TreeNode(val, root, null);
  let cur = root;
  while (cur.right && cur.right.val > val) cur = cur.right;
  cur.right = new TreeNode(val, cur.right, null); // the smaller tail hangs to the left of val
  return root;
}
