import { TreeNode } from "../../tools/ts/structures";

export function rob(root: TreeNode | null): number {
  // For every node keep [take, skip]:
  //   take = best total in its subtree when the node itself is robbed
  //   skip = best total in its subtree when the node is left alone
  // Children must be finished before their parent, so walk nodes in reverse pre-order.
  if (!root) return 0;
  const order: TreeNode[] = [];
  const stack: TreeNode[] = [root];
  while (stack.length) {
    const node = stack.pop()!;
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  const best = new Map<TreeNode, [number, number]>(); // node -> [take, skip]
  const get = (node: TreeNode | null): [number, number] => (node ? best.get(node)! : [0, 0]);
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const [lt, ls] = get(node.left);
    const [rt, rs] = get(node.right);
    const take = node.val + ls + rs; // children must be skipped
    const skip = Math.max(lt, ls) + Math.max(rt, rs); // each child free to choose
    best.set(node, [take, skip]);
  }
  const [t, s] = best.get(root)!;
  return Math.max(t, s);
}
