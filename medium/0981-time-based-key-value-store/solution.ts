export class TimeMap {
  // key -> { times, vals }: timestamps strictly increasing, as set calls guarantee
  private store = new Map<string, { times: number[]; vals: string[] }>();

  set(key: string, value: string, timestamp: number): void {
    let entry = this.store.get(key);
    if (!entry) {
      entry = { times: [], vals: [] };
      this.store.set(key, entry);
    }
    entry.times.push(timestamp);
    entry.vals.push(value);
  }

  get(key: string, timestamp: number): string {
    const entry = this.store.get(key);
    if (!entry) return "";
    // Binary search for the last stored timestamp <= timestamp.
    let lo = 0;
    let hi = entry.times.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (entry.times[mid] <= timestamp) lo = mid + 1;
      else hi = mid;
    }
    return lo > 0 ? entry.vals[lo - 1] : "";
  }
}
