import { TreeNode } from "../../tools/ts/structures";

export function getTargetCopy(original: TreeNode | null, cloned: TreeNode | null, target: TreeNode | null): TreeNode | null {
  // Walk both trees in lockstep; when the original side is target itself (by identity),
  // the cloned side is the answer. Identity, not value, so repeated values are safe.
  const stack: Array<[TreeNode | null, TreeNode | null]> = [[original, cloned]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    if (!a || !b) continue;
    if (a === target) return b;
    stack.push([a.right, b.right]);
    stack.push([a.left, b.left]);
  }
  return null;
}
