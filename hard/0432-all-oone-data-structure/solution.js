class Bucket {
  constructor(count = 0) {
    this.count = count;
    this.keys = new Set();
    this.prev = null;
    this.next = null;
  }
}

class AllOne {
  constructor() {
    // buckets sorted by count; head.next has the smallest count, tail.prev the largest
    this.head = new Bucket();
    this.tail = new Bucket();
    this.head.next = this.tail;
    this.tail.prev = this.head;
    this.where = new Map(); // key -> bucket holding it
  }

  insertAfter(node, count) {
    const b = new Bucket(count);
    b.prev = node;
    b.next = node.next;
    node.next.prev = b;
    node.next = b;
    return b;
  }

  removeIfEmpty(b) {
    if (b.keys.size === 0) {
      b.prev.next = b.next;
      b.next.prev = b.prev;
    }
  }

  /**
   * @param {string} key
   * @return {void}
   */
  inc(key) {
    const cur = this.where.get(key) || this.head; // a new key sits "before" count 1
    let nxt = cur.next;
    if (nxt === this.tail || nxt.count !== cur.count + 1) nxt = this.insertAfter(cur, cur.count + 1);
    nxt.keys.add(key);
    this.where.set(key, nxt);
    if (cur !== this.head) {
      cur.keys.delete(key);
      this.removeIfEmpty(cur);
    }
  }

  /**
   * @param {string} key
   * @return {void}
   */
  dec(key) {
    const cur = this.where.get(key);
    if (cur.count === 1) {
      this.where.delete(key);
    } else {
      let prv = cur.prev;
      if (prv === this.head || prv.count !== cur.count - 1) prv = this.insertAfter(prv, cur.count - 1);
      prv.keys.add(key);
      this.where.set(key, prv);
    }
    cur.keys.delete(key);
    this.removeIfEmpty(cur);
  }

  /**
   * @return {string}
   */
  getMaxKey() {
    if (this.tail.prev === this.head) return "";
    return this.tail.prev.keys.values().next().value;
  }

  /**
   * @return {string}
   */
  getMinKey() {
    if (this.head.next === this.tail) return "";
    return this.head.next.keys.values().next().value;
  }
}

module.exports = { AllOne };
