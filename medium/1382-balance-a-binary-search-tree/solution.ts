import { TreeNode } from "../../tools/ts/structures";

export function balanceBST(root: TreeNode | null): TreeNode | null {
  // 1. In-order traversal (iterative) gives the values in sorted order.
  const vals: number[] = [];
  const stack: TreeNode[] = [];
  let cur: TreeNode | null = root;
  while (stack.length || cur) {
    while (cur) {
      stack.push(cur);
      cur = cur.left;
    }
    const node: TreeNode = stack.pop()!;
    vals.push(node.val);
    cur = node.right;
  }
  // 2. Rebuild: the middle value becomes the root, each half a subtree (depth O(log n)).
  const build = (lo: number, hi: number): TreeNode | null => {
    if (lo > hi) return null;
    const mid = (lo + hi) >> 1;
    return new TreeNode(vals[mid], build(lo, mid - 1), build(mid + 1, hi));
  };
  return build(0, vals.length - 1);
}
