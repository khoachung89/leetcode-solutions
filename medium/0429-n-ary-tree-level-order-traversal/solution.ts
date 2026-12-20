import { NaryNode } from "../../tools/ts/structures"; // LeetCode calls this class _Node

export function levelOrder(root: NaryNode | null): number[][] {
  const result: number[][] = [];
  let level: NaryNode[] = root ? [root] : [];
  while (level.length) {
    result.push(level.map((node) => node.val));
    // The next level is every child of this level, left to right.
    const next: NaryNode[] = [];
    for (const node of level) for (const child of node.children || []) next.push(child);
    level = next;
  }
  return result;
}
