import { GraphNode } from "../../tools/ts/structures";

export function cloneGraph(node: GraphNode | null): GraphNode | null {
  if (!node) return null;
  const clones = new Map<GraphNode, GraphNode>([[node, new GraphNode(node.val)]]); // original -> copy
  const queue: GraphNode[] = [node];
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    for (const nb of cur.neighbors) {
      if (!clones.has(nb)) {
        clones.set(nb, new GraphNode(nb.val));
        queue.push(nb);
      }
      clones.get(cur)!.neighbors.push(clones.get(nb)!);
    }
  }
  return clones.get(node)!;
}
