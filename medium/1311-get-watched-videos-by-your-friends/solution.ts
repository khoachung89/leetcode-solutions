export function watchedVideosByFriends(
  watchedVideos: string[][],
  friends: number[][],
  id: number,
  level: number,
): string[] {
  // BFS from `id`, one whole level per round, to find people at exactly `level`.
  const seen = new Set<number>([id]);
  let frontier: number[] = [id];
  for (let k = 0; k < level; k++) {
    const next: number[] = [];
    for (const p of frontier) {
      for (const f of friends[p]) {
        if (!seen.has(f)) {
          seen.add(f);
          next.push(f);
        }
      }
    }
    frontier = next;
  }
  const freq = new Map<string, number>();
  for (const p of frontier) {
    for (const v of watchedVideos[p]) freq.set(v, (freq.get(v) ?? 0) + 1);
  }
  // Increasing frequency, ties broken alphabetically (plain code-unit order).
  return [...freq.keys()].sort((a, b) => {
    const d = freq.get(a)! - freq.get(b)!;
    if (d !== 0) return d;
    return a < b ? -1 : a > b ? 1 : 0;
  });
}
