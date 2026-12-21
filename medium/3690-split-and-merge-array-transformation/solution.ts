export function minSplitMerge(nums1: number[], nums2: number[]): number {
  const goal = nums2.join(",");
  const startKey = nums1.join(",");
  if (startKey === goal) return 0;
  const n = nums1.length;
  const dist = new Map<string, number>([[startKey, 0]]);
  const queue: number[][] = [nums1.slice()];
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    const d = dist.get(cur.join(","))!;
    for (let left = 0; left < n; left++) {
      for (let right = left; right < n; right++) {
        const block = cur.slice(left, right + 1);
        const rest = cur.slice(0, left).concat(cur.slice(right + 1));
        for (let pos = 0; pos <= rest.length; pos++) {
          const nxt = rest.slice(0, pos).concat(block, rest.slice(pos));
          const key = nxt.join(",");
          if (dist.has(key)) continue;
          if (key === goal) return d + 1;
          dist.set(key, d + 1);
          queue.push(nxt);
        }
      }
    }
  }
  return -1;
}
