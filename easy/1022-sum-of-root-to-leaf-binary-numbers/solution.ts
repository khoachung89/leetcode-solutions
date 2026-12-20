import { TreeNode } from "../../tools/ts/structures";

export function sumRootToLeaf(root: TreeNode | null): number {
  let total = 0;
  // Each entry: a node and the number read on the path above it.
  const stack: Array<[TreeNode, number]> = root ? [[root, 0]] : [];
  while (stack.length) {
    const [node, above] = stack.pop()!;
    const cur = above * 2 + node.val; // append this node's bit
    if (!node.left && !node.right) {
      total += cur;
      continue;
    }
    if (node.left) stack.push([node.left, cur]);
    if (node.right) stack.push([node.right, cur]);
  }
  return total;
}
