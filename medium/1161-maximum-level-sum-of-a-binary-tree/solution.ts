import { TreeNode } from "../../tools/ts/structures";

export function maxLevelSum(root: TreeNode | null): number {
  let bestSum = -Infinity, bestLevel = 0, level = 0;
  let queue: TreeNode[] = root ? [root] : [];
  while (queue.length) {
    level++;
    let s = 0;
    const next: TreeNode[] = [];
    for (const node of queue) {
      s += node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    if (s > bestSum) { // strict: keep the smallest level on ties
      bestSum = s;
      bestLevel = level;
    }
    queue = next;
  }
  return bestLevel;
}
