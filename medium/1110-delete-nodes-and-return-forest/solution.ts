import { TreeNode } from "../../tools/ts/structures";

export function delNodes(root: TreeNode | null, to_delete: number[]): Array<TreeNode | null> {
  const doomed = new Set(to_delete);
  const forest: Array<TreeNode | null> = [];

  // Returns the node to hang under the parent: null when this node is deleted.
  const visit = (node: TreeNode | null, parentGone: boolean): TreeNode | null => {
    if (!node) return null;
    const gone = doomed.has(node.val);
    if (parentGone && !gone) forest.push(node); // its parent vanished (or it is the root)
    node.left = visit(node.left, gone);
    node.right = visit(node.right, gone);
    return gone ? null : node;
  };

  visit(root, true);
  return forest;
}
