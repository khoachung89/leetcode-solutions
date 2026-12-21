export function findSubtreeSizes(parent: number[], s: string): number[] {
  const n = parent.length;
  const children: number[][] = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const newParent = parent.slice();
  const last: number[][] = Array.from({ length: 26 }, () => []); // ancestors on the path, per letter
  const preorder: number[] = [];
  const stack: Array<[number, number]> = [[0, 0]];
  while (stack.length) {
    const [node, idx] = stack.pop()!;
    const c = s.charCodeAt(node) - 97;
    if (idx === 0) {
      preorder.push(node);
      if (last[c].length) newParent[node] = last[c][last[c].length - 1]; // closest same-letter ancestor
      last[c].push(node);
    }
    if (idx < children[node].length) {
      stack.push([node, idx + 1], [children[node][idx], 0]);
    } else {
      last[c].pop();
    }
  }
  // A new parent is an old ancestor, so reversed pre-order handles children first.
  const size = new Array<number>(n).fill(1);
  for (let i = n - 1; i >= 0; i--) {
    const node = preorder[i];
    if (node !== 0) size[newParent[node]] += size[node];
  }
  return size;
}
