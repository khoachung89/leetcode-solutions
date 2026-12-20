class Node {
  constructor(key = 0, val = 0) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    this.capacity = capacity;
    this.nodes = new Map(); // key -> node in the recency list
    // sentinels: head.next is the most recent entry, tail.prev the least recent
    this.head = new Node();
    this.tail = new Node();
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  unlink(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  pushFront(node) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }

  /**
   * @param {number} key
   * @return {number}
   */
  get(key) {
    const node = this.nodes.get(key);
    if (!node) return -1;
    this.unlink(node);
    this.pushFront(node); // just used: now the most recent
    return node.val;
  }

  /**
   * @param {number} key
   * @param {number} value
   * @return {void}
   */
  put(key, value) {
    let node = this.nodes.get(key);
    if (node) {
      node.val = value;
      this.unlink(node);
      this.pushFront(node);
      return;
    }
    if (this.nodes.size === this.capacity) {
      const lru = this.tail.prev; // least recently used entry
      this.unlink(lru);
      this.nodes.delete(lru.key);
    }
    node = new Node(key, value);
    this.nodes.set(key, node);
    this.pushFront(node);
  }
}

module.exports = { LRUCache };
