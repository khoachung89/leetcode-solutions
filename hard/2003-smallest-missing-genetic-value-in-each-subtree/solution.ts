export function smallestMissingValueSubtree(parents: number[], nums: number[]): number[] {
  const n = parents.length;
  const ans: number[] = new Array(n).fill(1);
  let node = nums.indexOf(1); // only ancestors of this node can miss something above 1
  if (node === -1) return ans;
  const children: number[][] = Array.from({ length: n }, () => []);
  for (let v = 1; v < n; v++) children[parents[v]].push(v);
  let maxVal = 0;
  for (const x of nums) if (x > maxVal) maxVal = x;
  const seen = new Uint8Array(maxVal + 2);
  const visited = new Uint8Array(n);
  let missing = 1;
  while (node !== -1) {
    const stack: number[] = [node];
    while (stack.length) {
      const x = stack.pop()!;
      if (visited[x]) continue;
      visited[x] = 1;
      seen[nums[x]] = 1;
      for (const c of children[x]) if (!visited[c]) stack.push(c);
    }
    while (seen[missing]) missing++;
    ans[node] = missing;
    node = parents[node];
  }
  return ans;
}
