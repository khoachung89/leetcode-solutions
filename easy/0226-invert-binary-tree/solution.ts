import { TreeNode } from "../../tools/ts/structures";

export function invertTree(root: TreeNode | null): TreeNode | null {
  // Swap the children of every node; the order of visits does not matter.
  const stack: Array<TreeNode | null> = [root];
  while (stack.length) {
    const node = stack.pop()!;
    if (!node) continue;
    [node.left, node.right] = [node.right, node.left];
    stack.push(node.left, node.right);
  }
  return root;
}
