import { TreeNode } from "../../tools/ts/structures";

export function distanceK(root: TreeNode | null, target: TreeNode | null, k: number): number[] {
  if (!root || !target) return [];
  // Record every node's parent so the tree can be walked in all three directions.
  const parent = new Map<TreeNode, TreeNode | null>([[root, null]]);
  const stack: TreeNode[] = [root];
  while (stack.length > 0) {
    const node = stack.pop()!;
    for (const child of [node.left, node.right]) {
      if (child) {
        parent.set(child, node);
        stack.push(child);
      }
    }
  }
  // Breadth-first search from the target, one ring of distance per round.
  const seen = new Set<TreeNode>([target]);
  let frontier: TreeNode[] = [target];
  for (let d = 0; d < k && frontier.length > 0; d++) {
    const next: TreeNode[] = [];
    for (const node of frontier) {
      for (const nb of [node.left, node.right, parent.get(node) ?? null]) {
        if (nb && !seen.has(nb)) {
          seen.add(nb);
          next.push(nb);
        }
      }
    }
    frontier = next;
  }
  return frontier.map((node) => node.val);
}
