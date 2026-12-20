export function maxPower(stations: number[], r: number, k: number): number {
  const n = stations.length;
  const prefix: number[] = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stations[i];
  // power[i] = stations within distance r of city i
  const power: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    power[i] = prefix[Math.min(n, i + r + 1)] - prefix[Math.max(0, i - r)];
  }
  const can = (target: number): boolean => {
    const extra: number[] = new Array(n + 1).fill(0); // difference array of the stations we add
    let added = 0; // added stations that reach the current city
    let left = k;
    for (let i = 0; i < n; i++) {
      added += extra[i];
      const need = target - power[i] - added;
      if (need > 0) {
        if (need > left) return false;
        left -= need;
        added += need;
        // Place them as far right as possible: at i + r, covering i .. i + 2r.
        extra[Math.min(n, i + 2 * r + 1)] -= need;
      }
    }
    return true;
  };
  let lo = power.reduce((a, b) => Math.min(a, b), Infinity);
  let hi = lo + k;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (can(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}
