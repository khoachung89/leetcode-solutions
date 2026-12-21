export function longestSubarray(nums: number[], k: number): number {
  const n = nums.length;
  const mod = (x: number): number => ((x % k) + k) % k;
  const first: number[] = new Array(k).fill(-1);
  const last: number[] = new Array(k).fill(-1);
  first[0] = last[0] = 0;
  let p = 0;
  for (let i = 0; i < n; i++) {
    p = mod(p + nums[i]);
    if (first[p] < 0) first[p] = i + 1;
    last[p] = i + 1;
  }

  let best = 0;
  const order: number[] = [];
  for (let v = 0; v < k; v++) {
    if (first[v] >= 0) {
      best = Math.max(best, last[v] - first[v]); // no negation
      order.push(v);
    }
  }
  order.sort((x, y) => first[x] - first[y]);

  const groups = new Map<number, number[]>(); // c = 2x mod k -> positions
  for (let i = 0; i < n; i++) {
    const c = mod(2 * nums[i]);
    let list = groups.get(c);
    if (!list) {
      list = [];
      groups.set(c, list);
    }
    list.push(i);
  }

  for (const [c, pos] of groups) {
    let j = 0;
    for (const v of order) {
      const f = first[v];
      if (n - f <= best) break;
      while (j < pos.length && pos[j] < f) j++;
      if (j === pos.length) break;
      const e = last[(v + c) % k];
      if (e > pos[j] && e - f > best) best = e - f;
    }
  }
  return best;
}
