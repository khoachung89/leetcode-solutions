import { TreeNode } from "../../tools/ts/structures";

// Leaf values from left to right (iterative DFS, right child pushed first).
function leaves(root: TreeNode | null): number[] {
  const out: number[] = [];
  const stack: TreeNode[] = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop()!;
    if (!node.left && !node.right) out.push(node.val);
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return out;
}

export function leafSimilar(root1: TreeNode | null, root2: TreeNode | null): boolean {
  const a = leaves(root1);
  const b = leaves(root2);
  return a.length === b.length && a.every((v, i) => v === b[i]);
}
