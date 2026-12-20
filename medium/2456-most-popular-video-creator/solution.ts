export function mostPopularCreator(creators: string[], ids: string[], views: number[]): string[][] {
  const total = new Map<string, number>(); // creator -> sum of views (fits a double exactly)
  const best = new Map<string, [number, string]>(); // creator -> [views, id] of the top video
  for (let k = 0; k < creators.length; k++) {
    const c = creators[k];
    const i = ids[k];
    const v = views[k];
    total.set(c, (total.get(c) ?? 0) + v);
    const cur = best.get(c);
    if (cur === undefined || v > cur[0] || (v === cur[0] && i < cur[1])) best.set(c, [v, i]);
  }
  let top = -1;
  for (const s of total.values()) if (s > top) top = s;
  const out: string[][] = [];
  for (const [c, s] of total) if (s === top) out.push([c, (best.get(c) as [number, string])[1]]);
  return out;
}
