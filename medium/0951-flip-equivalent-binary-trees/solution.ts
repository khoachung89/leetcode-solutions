import { TreeNode } from "../../tools/ts/structures";

export function flipEquiv(root1: TreeNode | null, root2: TreeNode | null): boolean {
  // Iterative: each stack entry is a pair of subtrees that must be flip equivalent.
  const stack: Array<[TreeNode | null, TreeNode | null]> = [[root1, root2]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    if (!a && !b) continue;
    if (!a || !b || a.val !== b.val) return false;
    // Values are unique, so the left child of a decides which child of b it pairs with.
    const aLeft = a.left ? a.left.val : null;
    const bLeft = b.left ? b.left.val : null;
    if (aLeft === bLeft) {
      stack.push([a.left, b.left], [a.right, b.right]);
    } else {
      stack.push([a.left, b.right], [a.right, b.left]);
    }
  }
  return true;
}
