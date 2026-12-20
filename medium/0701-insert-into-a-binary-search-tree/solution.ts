import { TreeNode } from "../../tools/ts/structures";

export function insertIntoBST(root: TreeNode | null, val: number): TreeNode | null {
  const newNode = new TreeNode(val);
  if (!root) return newNode;
  let node: TreeNode = root;
  while (true) {
    if (val < node.val) {
      if (!node.left) {
        node.left = newNode; // empty spot found: hang the new leaf here
        return root;
      }
      node = node.left;
    } else {
      if (!node.right) {
        node.right = newNode;
        return root;
      }
      node = node.right;
    }
  }
}
