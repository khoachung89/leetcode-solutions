import { TreeNode } from "../../tools/ts/structures";

export function removeLeafNodes(root: TreeNode | null, target: number): TreeNode | null {
  // A node (already pruned below) that is now a leaf holding target.
  const doomed = (node: TreeNode | null): boolean =>
    node !== null && node.left === null && node.right === null && node.val === target;

  // Reverse of a root-right-left preorder lists every child before its parent,
  // so each node is handled after its subtrees are already pruned.
  const order: TreeNode[] = [];
  const stack: TreeNode[] = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop()!;
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    if (doomed(node.left)) node.left = null;
    if (doomed(node.right)) node.right = null;
  }
  return doomed(root) ? null : root;
}
