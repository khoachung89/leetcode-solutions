import { TreeNode } from "../../tools/ts/structures";

export function postorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = [];
  const stack: TreeNode[] = [];
  let node: TreeNode | null = root;
  let lastVisited: TreeNode | null = null;
  while (node || stack.length) {
    while (node) {
      // walk down the left spine, remembering the path
      stack.push(node);
      node = node.left;
    }
    const top = stack[stack.length - 1];
    if (top.right && top.right !== lastVisited) {
      node = top.right; // right subtree not done yet: go there first
    } else {
      result.push(top.val); // both subtrees done: visit the node
      lastVisited = stack.pop()!;
    }
  }
  return result;
}
