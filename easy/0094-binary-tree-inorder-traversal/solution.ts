import { TreeNode } from "../../tools/ts/structures";

export function inorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = [];
  const stack: TreeNode[] = [];
  let node = root;
  while (node || stack.length) {
    while (node) {
      // go as far left as possible, remembering the path
      stack.push(node);
      node = node.left;
    }
    const top = stack.pop()!;
    result.push(top.val); // left subtree done: visit the node
    node = top.right; // then its right subtree
  }
  return result;
}
