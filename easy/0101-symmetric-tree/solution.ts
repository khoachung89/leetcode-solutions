import { TreeNode } from "../../tools/ts/structures";

export function isSymmetric(root: TreeNode | null): boolean {
  if (!root) return true;
  // Pairs of nodes that must mirror each other: outer with outer, inner with inner.
  const stack: Array<[TreeNode | null, TreeNode | null]> = [[root.left, root.right]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    if (!a && !b) continue;
    if (!a || !b || a.val !== b.val) return false;
    stack.push([a.left, b.right]); // outer pair
    stack.push([a.right, b.left]); // inner pair
  }
  return true;
}
