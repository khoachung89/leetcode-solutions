import { TreeNode } from "../../tools/ts/structures";

export function flatten(root: TreeNode | null): void {
  let node = root;
  while (node) {
    if (node.left) {
      // The rightmost node of the left subtree comes just before node.right in preorder.
      let tail: TreeNode = node.left;
      while (tail.right) tail = tail.right;
      tail.right = node.right;
      node.right = node.left;
      node.left = null;
    }
    node = node.right;
  }
}
