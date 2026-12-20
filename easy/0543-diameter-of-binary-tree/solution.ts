import { TreeNode } from "../../tools/ts/structures";

export function diameterOfBinaryTree(root: TreeNode | null): number {
  // Iterative post-order: depth(node) = edges on the longest downward path + 1.
  const depth = new Map<TreeNode, number>();
  const get = (node: TreeNode | null): number => (node ? depth.get(node)! : 0);
  let best = 0;
  const stack: Array<[TreeNode, boolean]> = root ? [[root, false]] : [];
  while (stack.length) {
    const [node, childrenDone] = stack.pop()!;
    if (childrenDone) {
      const left = get(node.left);
      const right = get(node.right);
      best = Math.max(best, left + right); // longest path bending at this node
      depth.set(node, 1 + Math.max(left, right));
    } else {
      stack.push([node, true]);
      if (node.left) stack.push([node.left, false]);
      if (node.right) stack.push([node.right, false]);
    }
  }
  return best;
}
