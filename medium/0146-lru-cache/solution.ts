class CacheNode {
  prev: CacheNode | null = null;
  next: CacheNode | null = null;
  constructor(public key: number = 0, public val: number = 0) {}
}

export class LRUCache {
  private capacity: number;
  private nodes = new Map<number, CacheNode>(); // key -> node in the recency list
  // sentinels: head.next is the most recent entry, tail.prev the least recent
  private head = new CacheNode();
  private tail = new CacheNode();

  constructor(capacity: number) {
    this.capacity = capacity;
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private unlink(node: CacheNode): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
  }

  private pushFront(node: CacheNode): void {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  get(key: number): number {
    const node = this.nodes.get(key);
    if (!node) return -1;
    this.unlink(node);
    this.pushFront(node); // just used: now the most recent
    return node.val;
  }

  put(key: number, value: number): void {
    const existing = this.nodes.get(key);
    if (existing) {
      existing.val = value;
      this.unlink(existing);
      this.pushFront(existing);
      return;
    }
    if (this.nodes.size === this.capacity) {
      const lru = this.tail.prev!; // least recently used entry
      this.unlink(lru);
      this.nodes.delete(lru.key);
    }
    const node = new CacheNode(key, value);
    this.nodes.set(key, node);
    this.pushFront(node);
  }
}
