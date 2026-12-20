import { TreeNode } from "../../tools/ts/structures";

export function findDuplicateSubtrees(root: TreeNode | null): Array<TreeNode | null> {
  // Every distinct subtree shape gets an integer id; key = "leftId,val,rightId".
  const ids = new Map<string, number>(); // key -> id
  const count = new Map<number, number>(); // id -> number of subtrees with that shape
  const nodeId = new Map<TreeNode, number>(); // node -> id
  const idOf = (node: TreeNode | null): number => (node ? nodeId.get(node)! : 0);
  const result: TreeNode[] = [];
  // Iterative post-order: reverse a root-right-left preorder so children come first.
  const order: TreeNode[] = [];
  const stack: TreeNode[] = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop()!;
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const key = `${idOf(node.left)},${node.val},${idOf(node.right)}`;
    if (!ids.has(key)) ids.set(key, ids.size + 1);
    const sid = ids.get(key)!;
    nodeId.set(node, sid);
    const c = (count.get(sid) ?? 0) + 1;
    count.set(sid, c);
    if (c === 2) result.push(node); // report each shape once, on its second sighting
  }
  return result;
}
