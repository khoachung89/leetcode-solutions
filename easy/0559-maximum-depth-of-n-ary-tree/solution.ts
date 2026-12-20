import { NaryNode } from "../../tools/ts/structures"; // LeetCode calls this class _Node

export function maxDepth(root: NaryNode | null): number {
  if (!root) return 0;
  // BFS: count the levels; each round replaces the level by all its children.
  let depth = 0;
  let level: NaryNode[] = [root];
  while (level.length) {
    depth++;
    const next: NaryNode[] = [];
    for (const node of level) for (const child of node.children || []) next.push(child);
    level = next;
  }
  return depth;
}
