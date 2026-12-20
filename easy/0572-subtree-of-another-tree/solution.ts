import { TreeNode } from "../../tools/ts/structures";

// Compare two trees node by node with an explicit stack of pairs.
function same(a: TreeNode | null, b: TreeNode | null): boolean {
  const stack: Array<[TreeNode | null, TreeNode | null]> = [[a, b]];
  while (stack.length) {
    const [x, y] = stack.pop()!;
    if (!x && !y) continue;
    if (!x || !y || x.val !== y.val) return false;
    stack.push([x.left, y.left]);
    stack.push([x.right, y.right]);
  }
  return true;
}

export function isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
  // Try every node of root as the top of a copy of subRoot.
  const stack: Array<TreeNode | null> = [root];
  while (stack.length) {
    const node = stack.pop()!;
    if (!node) continue;
    if (node.val === subRoot!.val && same(node, subRoot)) return true;
    stack.push(node.left);
    stack.push(node.right);
  }
  return false;
}
