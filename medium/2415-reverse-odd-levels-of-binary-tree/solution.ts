import { TreeNode } from "../../tools/ts/structures";

export function reverseOddLevels(root: TreeNode | null): TreeNode | null {
  // Walk mirror-image pairs of nodes; on an odd level the two values trade places.
  const stack: Array<[TreeNode | null, TreeNode | null, number]> = root ? [[root.left, root.right, 1]] : [];
  while (stack.length) {
    const [a, b, level] = stack.pop()!;
    if (!a || !b) continue; // perfect tree: both are null together
    if (level % 2 === 1) [a.val, b.val] = [b.val, a.val];
    stack.push([a.left, b.right, level + 1]);
    stack.push([a.right, b.left, level + 1]);
  }
  return root;
}
