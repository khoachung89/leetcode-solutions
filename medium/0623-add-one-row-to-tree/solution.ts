import { TreeNode } from "../../tools/ts/structures";

export function addOneRow(root: TreeNode | null, val: number, depth: number): TreeNode | null {
  if (depth === 1) return new TreeNode(val, root, null); // the old tree hangs as the left child
  let level: TreeNode[] = root ? [root] : []; // nodes at depth 1
  for (let d = 1; d < depth - 1; d++) {
    const next: TreeNode[] = [];
    for (const node of level) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    level = next;
  }
  for (const node of level) {
    node.left = new TreeNode(val, node.left, null);
    node.right = new TreeNode(val, null, node.right);
  }
  return root;
}
