import { TreeNode } from "../../tools/ts/structures";

export function amountOfTime(root: TreeNode | null, start: number): number {
  if (!root) return 0;
  // Record each node's parent so the tree can be walked like an undirected graph.
  const parent = new Map<TreeNode, TreeNode | null>([[root, null]]);
  let startNode: TreeNode = root;
  const stack: TreeNode[] = [root];
  while (stack.length) {
    const node = stack.pop()!;
    if (node.val === start) startNode = node;
    for (const child of [node.left, node.right]) {
      if (child) {
        parent.set(child, node);
        stack.push(child);
      }
    }
  }
  // BFS from the start node; each level is one minute.
  const seen = new Set<TreeNode>([startNode]);
  let queue: TreeNode[] = [startNode];
  let minutes = -1;
  while (queue.length) {
    minutes++;
    const next: TreeNode[] = [];
    for (const node of queue) {
      for (const nxt of [node.left, node.right, parent.get(node) ?? null]) {
        if (nxt && !seen.has(nxt)) {
          seen.add(nxt);
          next.push(nxt);
        }
      }
    }
    queue = next;
  }
  return minutes;
}
