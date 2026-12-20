import { TreeNode } from "../../tools/ts/structures";

export function checkTree(root: TreeNode | null): boolean {
  // The tree always has exactly a root and its two children.
  return root!.val === root!.left!.val + root!.right!.val;
}
