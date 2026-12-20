class LFUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    this.capacity = capacity;
    this.entries = new Map(); // key -> { value, freq }
    // use count -> Set of keys with that count; a Set iterates in insertion order,
    // so its first key is the least recently used one.
    this.groups = new Map();
    this.minFreq = 0; // smallest use count present (valid whenever the cache is not empty)
  }

  _touch(key, entry) {
    // Move key from its count group to the next one, as the most recent entry there.
    const f = entry.freq;
    const group = this.groups.get(f);
    group.delete(key);
    if (group.size === 0) {
      this.groups.delete(f);
      if (this.minFreq === f) this.minFreq = f + 1;
    }
    entry.freq = f + 1;
    if (!this.groups.has(f + 1)) this.groups.set(f + 1, new Set());
    this.groups.get(f + 1).add(key);
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    const entry = this.entries.get(key);
    if (!entry) return -1;
    this._touch(key, entry);
    return entry.value;
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  put(key, value) {
    if (this.capacity <= 0) return;
    const entry = this.entries.get(key);
    if (entry) {
      entry.value = value;
      this._touch(key, entry);
      return;
    }
    if (this.entries.size >= this.capacity) {
      // Evict the least recently used key among those with the smallest count.
      const group = this.groups.get(this.minFreq);
      const old = group.values().next().value;
      group.delete(old);
      if (group.size === 0) this.groups.delete(this.minFreq);
      this.entries.delete(old);
    }
    this.entries.set(key, { value, freq: 1 });
    if (!this.groups.has(1)) this.groups.set(1, new Set());
    this.groups.get(1).add(key);
    this.minFreq = 1; // a new key always has the smallest count
  }
}

module.exports = { LFUCache };
