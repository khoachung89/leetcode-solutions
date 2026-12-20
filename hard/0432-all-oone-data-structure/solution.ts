class Bucket {
  keys = new Set<string>();
  prev: Bucket | null = null;
  next: Bucket | null = null;
  constructor(public count: number = 0) {}
}

export class AllOne {
  // buckets sorted by count; head.next has the smallest count, tail.prev the largest
  private head = new Bucket();
  private tail = new Bucket();
  private where = new Map<string, Bucket>(); // key -> bucket holding it

  constructor() {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private insertAfter(node: Bucket, count: number): Bucket {
    const b = new Bucket(count);
    b.prev = node;
    b.next = node.next;
    node.next!.prev = b;
    node.next = b;
    return b;
  }

  private removeIfEmpty(b: Bucket): void {
    if (b.keys.size === 0) {
      b.prev!.next = b.next;
      b.next!.prev = b.prev;
    }
  }

  inc(key: string): void {
    const cur = this.where.get(key) ?? this.head; // a new key sits "before" count 1
    let nxt = cur.next!;
    if (nxt === this.tail || nxt.count !== cur.count + 1) nxt = this.insertAfter(cur, cur.count + 1);
    nxt.keys.add(key);
    this.where.set(key, nxt);
    if (cur !== this.head) {
      cur.keys.delete(key);
      this.removeIfEmpty(cur);
    }
  }

  dec(key: string): void {
    const cur = this.where.get(key)!;
    if (cur.count === 1) {
      this.where.delete(key);
    } else {
      let prv = cur.prev!;
      if (prv === this.head || prv.count !== cur.count - 1) prv = this.insertAfter(prv, cur.count - 1);
      prv.keys.add(key);
      this.where.set(key, prv);
    }
    cur.keys.delete(key);
    this.removeIfEmpty(cur);
  }

  getMaxKey(): string {
    if (this.tail.prev === this.head) return "";
    return this.tail.prev!.keys.values().next().value as string;
  }

  getMinKey(): string {
    if (this.head.next === this.tail) return "";
    return this.head.next!.keys.values().next().value as string;
  }
}
