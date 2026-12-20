import { TreeNode } from "../../tools/ts/structures";

export function sumOfLeftLeaves(root: TreeNode | null): number {
  let total = 0;
  const stack: [TreeNode, boolean][] = root ? [[root, false]] : [];
  while (stack.length) {
    const [node, isLeft] = stack.pop()!;
    if (!node.left && !node.right) {
      if (isLeft) total += node.val;
      continue;
    }
    if (node.left) stack.push([node.left, true]);
    if (node.right) stack.push([node.right, false]);
  }
  return total;
}
