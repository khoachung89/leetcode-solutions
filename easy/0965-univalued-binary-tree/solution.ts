import { TreeNode } from "../../tools/ts/structures";

export function isUnivalTree(root: TreeNode | null): boolean {
  // Every node must hold the root's value.
  if (!root) return true;
  const target = root.val;
  const stack: Array<TreeNode | null> = [root];
  while (stack.length) {
    const node = stack.pop()!;
    if (!node) continue;
    if (node.val !== target) return false;
    stack.push(node.left, node.right);
  }
  return true;
}
