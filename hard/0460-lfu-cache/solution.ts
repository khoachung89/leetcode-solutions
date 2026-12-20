interface Entry {
  value: number;
  freq: number;
}

export class LFUCache {
  private readonly capacity: number;
  private readonly entries = new Map<number, Entry>();
  // use count -> Set of keys with that count; a Set iterates in insertion order,
  // so its first key is the least recently used one.
  private readonly groups = new Map<number, Set<number>>();
  private minFreq = 0; // smallest use count present (valid whenever the cache is not empty)

  constructor(capacity: number) {
    this.capacity = capacity;
  }

  private touch(key: number, entry: Entry): void {
    // Move key from its count group to the next one, as the most recent entry there.
    const f = entry.freq;
    const group = this.groups.get(f)!;
    group.delete(key);
    if (group.size === 0) {
      this.groups.delete(f);
      if (this.minFreq === f) this.minFreq = f + 1;
    }
    entry.freq = f + 1;
    if (!this.groups.has(f + 1)) this.groups.set(f + 1, new Set());
    this.groups.get(f + 1)!.add(key);
  }

  get(key: number): number {
    const entry = this.entries.get(key);
    if (!entry) return -1;
    this.touch(key, entry);
    return entry.value;
  }

  put(key: number, value: number): void {
    if (this.capacity <= 0) return;
    const entry = this.entries.get(key);
    if (entry) {
      entry.value = value;
      this.touch(key, entry);
      return;
    }
    if (this.entries.size >= this.capacity) {
      // Evict the least recently used key among those with the smallest count.
      const group = this.groups.get(this.minFreq)!;
      const old = group.values().next().value as number;
      group.delete(old);
      if (group.size === 0) this.groups.delete(this.minFreq);
      this.entries.delete(old);
    }
    this.entries.set(key, { value, freq: 1 });
    if (!this.groups.has(1)) this.groups.set(1, new Set());
    this.groups.get(1)!.add(key);
    this.minFreq = 1; // a new key always has the smallest count
  }
}
