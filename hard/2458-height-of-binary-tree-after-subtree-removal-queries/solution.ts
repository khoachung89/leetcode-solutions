import { TreeNode } from "../../tools/ts/structures";

export function treeQueries(root: TreeNode | null, queries: number[]): number[] {
  if (!root) return queries.map(() => 0);
  // Level-order walk: depth of every node, and an order in which children come after parents.
  const order: TreeNode[] = [root];
  const depth = new Map<number, number>([[root.val, 0]]);
  for (let i = 0; i < order.length; i++) {
    const node = order[i];
    for (const child of [node.left, node.right]) {
      if (child) {
        depth.set(child.val, depth.get(node.val)! + 1);
        order.push(child);
      }
    }
  }

  // Heights (in edges) bottom-up, by walking the order backwards.
  const height = new Map<number, number>();
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    let h = -1;
    if (node.left) h = Math.max(h, height.get(node.left.val)!);
    if (node.right) h = Math.max(h, height.get(node.right.val)!);
    height.set(node.val, h + 1);
  }

  // For every depth: the two largest "depth + height" values and which node gives the largest.
  const levels = depth.get(order[order.length - 1].val)! + 1;
  const best1: number[] = new Array(levels).fill(-1);
  const best1Node: number[] = new Array(levels).fill(0);
  const best2: number[] = new Array(levels).fill(-1);
  for (const node of order) {
    const d = depth.get(node.val)!;
    const v = d + height.get(node.val)!;
    if (v > best1[d]) {
      best2[d] = best1[d];
      best1[d] = v;
      best1Node[d] = node.val;
    } else if (v > best2[d]) {
      best2[d] = v;
    }
  }

  return queries.map((q) => {
    const d = depth.get(q)!;
    const other = best1Node[d] === q ? best2[d] : best1[d];
    return Math.max(other, d - 1); // with no other node on this level, the parent's level is the bottom
  });
}
