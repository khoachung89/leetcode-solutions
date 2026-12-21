export function minInversions(words: string[], target: number[]): number {
  const n = words.length;
  const pos: number[] = new Array(n);
  target.forEach((idx, p) => (pos[idx] = p));

  // trie: children[node][letter 0..9] = child node or -1
  const children: number[][] = [new Array(10).fill(-1)];
  const mark: number[] = [-1];
  for (let i = 0; i < n; i++) {
    let node = 0;
    for (const ch of words[i]) {
      const c = ch.charCodeAt(0) - 97;
      if (children[node][c] === -1) {
        children[node][c] = children.length;
        children.push(new Array(10).fill(-1));
        mark.push(-1);
      }
      node = children[node][c];
    }
    mark[node] = pos[i];
  }

  let total = 0;

  // returns the sorted target positions of the subtree
  function dfs(node: number): number[] {
    const lists: number[][] = [];
    for (const ch of children[node]) if (ch !== -1) lists.push(dfs(ch));
    const c = lists.length;
    if (c >= 2) {
      // w[i][j] = inversions when block i is placed before block j
      const w: number[][] = Array.from({ length: c }, () => new Array(c).fill(0));
      for (let i = 0; i < c; i++) {
        const a = lists[i];
        for (let j = i + 1; j < c; j++) {
          const b = lists[j];
          let cnt = 0;
          let q = 0;
          for (const x of a) {
            while (q < b.length && b[q] < x) q++;
            cnt += q;
          }
          w[i][j] = cnt;
          w[j][i] = a.length * b.length - cnt;
        }
      }
      const full = 1 << c;
      const add: number[][] = [];
      for (let j = 0; j < c; j++) {
        const arr: number[] = new Array(full).fill(0);
        for (let mask = 1; mask < full; mask++) {
          const low = mask & -mask;
          arr[mask] = arr[mask ^ low] + w[31 - Math.clz32(low)][j];
        }
        add.push(arr);
      }
      const dp: number[] = new Array(full).fill(Infinity);
      dp[0] = 0;
      for (let mask = 0; mask < full; mask++) {
        const cur = dp[mask];
        if (cur === Infinity) continue;
        for (let j = 0; j < c; j++) {
          if (mask & (1 << j)) continue;
          const nm = mask | (1 << j);
          const v = cur + add[j][mask];
          if (v < dp[nm]) dp[nm] = v;
        }
      }
      total += dp[full - 1];
    }
    let merged: number[];
    if (c === 0) merged = [];
    else if (c === 1) merged = lists[0];
    else merged = lists.flat().sort((x, y) => x - y);
    const p = mark[node];
    if (p >= 0) {
      // the node's own word precedes its whole subtree
      let lo = 0;
      let hi = merged.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (merged[mid] < p) lo = mid + 1;
        else hi = mid;
      }
      total += lo;
      merged.splice(lo, 0, p);
    }
    return merged;
  }

  dfs(0);
  return total;
}
