import { TreeNode } from "../../tools/ts/structures";

export function buildTree(inorder: number[], postorder: number[]): TreeNode | null {
  const pos = new Map<number, number>(); // value -> index in inorder
  inorder.forEach((v, i) => pos.set(v, i));
  const dummy = new TreeNode(); // the real root becomes dummy.left
  // Each task: build the subtree whose inorder starts at q and postorder starts at p,
  // with `size` nodes, and hang it on `parent` (left or right side).
  const stack: Array<[number, number, number, TreeNode, boolean]> = [[0, 0, inorder.length, dummy, true]];
  while (stack.length) {
    const [q, p, size, parent, isLeft] = stack.pop()!;
    if (size === 0) continue;
    const node = new TreeNode(postorder[p + size - 1]); // last in postorder = root of this range
    if (isLeft) parent.left = node;
    else parent.right = node;
    const k = pos.get(node.val)! - q; // nodes left of the root in inorder = left subtree size
    stack.push([q, p, k, node, true]);
    stack.push([q + k + 1, p + k, size - 1 - k, node, false]);
  }
  return dummy.left;
}
