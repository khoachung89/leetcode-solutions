export function closestRoom(rooms: number[][], queries: number[][]): number[] {
  const ids = rooms.map((r) => r[0]).sort((a, b) => a - b); // room ids are distinct
  const m = ids.length;
  const rank = new Map<number, number>();
  ids.forEach((id, i) => rank.set(id, i + 1));
  const tree: number[] = new Array(m + 1).fill(0); // Fenwick tree: which ids are "open" (large enough)
  let top = 1;
  while (top * 2 <= m) top *= 2;

  const add = (i: number): void => {
    for (; i <= m; i += i & -i) tree[i]++;
  };
  const prefix = (i: number): number => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const kth = (k: number): number => {
    // id of the k-th smallest open room
    let pos = 0;
    for (let step = top; step > 0; step >>= 1) {
      if (pos + step <= m && tree[pos + step] < k) {
        pos += step;
        k -= tree[pos];
      }
    }
    return ids[pos];
  };
  const upperBound = (x: number): number => {
    let lo = 0;
    let hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ids[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  const bySize = [...rooms].sort((a, b) => b[1] - a[1]);
  const order = queries.map((_, i) => i).sort((a, b) => queries[b][1] - queries[a][1]);
  const ans: number[] = new Array(queries.length).fill(-1);
  let j = 0;
  let opened = 0;
  for (const q of order) {
    const [preferred, minSize] = queries[q];
    while (j < m && bySize[j][1] >= minSize) {
      add(rank.get(bySize[j][0])!);
      opened++;
      j++;
    }
    if (opened === 0) continue;
    const c = prefix(upperBound(preferred)); // open rooms with id <= preferred
    let best = -1;
    if (c > 0) best = kth(c); // closest from below
    if (c < opened) {
      const above = kth(c + 1); // closest from above
      if (best === -1 || above - preferred < preferred - best) best = above;
    }
    ans[q] = best;
  }
  return ans;
}
