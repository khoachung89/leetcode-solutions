export function deleteDuplicateFolder(paths: string[][]): string[][] {
  // trie of folders, node 0 is the root; a child is always created after its parent,
  // so every child has a larger index than its parent
  const children: Map<string, number>[] = [new Map()];
  const parent: number[] = [-1];
  const nameOf: string[] = [""];
  for (const path of paths) {
    let cur = 0;
    for (const name of path) {
      let next = children[cur].get(name);
      if (next === undefined) {
        next = children.length;
        children.push(new Map());
        parent.push(cur);
        nameOf.push(name);
        children[cur].set(name, next);
      }
      cur = next;
    }
  }
  const n = children.length;

  // bottom-up (decreasing index): id of a subtree shape = sorted (name, child id) pairs
  const shapeId = new Map<string, number>();
  const shapeCount: number[] = [];
  const nodeShape: number[] = new Array(n).fill(0);
  for (let v = n - 1; v >= 0; v--) {
    const parts: string[] = [];
    for (const [name, c] of children[v]) parts.push(name + ":" + nodeShape[c]);
    parts.sort();
    const key = parts.join(",");
    let sid = shapeId.get(key);
    if (sid === undefined) {
      sid = shapeCount.length;
      shapeId.set(key, sid);
      shapeCount.push(0);
    }
    shapeCount[sid]++;
    nodeShape[v] = sid;
  }
  const empty = shapeId.get("")!; // leaves never count as duplicates

  // top-down (increasing index): a folder survives if it is unique and its parent survives
  const result: string[][] = [];
  const fullPath: (string[] | null)[] = new Array(n).fill(null);
  fullPath[0] = [];
  for (let v = 1; v < n; v++) {
    const p = parent[v];
    const base = fullPath[p];
    if (base === null) continue; // an ancestor was deleted
    const sid = nodeShape[v];
    if (sid !== empty && shapeCount[sid] > 1) continue; // deleted together with its subtree
    const path = [...base, nameOf[v]];
    fullPath[v] = path;
    result.push(path);
  }
  return result;
}
