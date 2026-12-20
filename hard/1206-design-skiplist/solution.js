const MAX_LEVEL = 16; // 2^16 > 5 * 10^4 calls, enough levels for the expected sizes
const P = 0.5;

class SkipNode {
  constructor(val, level) {
    this.val = val;
    this.next = new Array(level).fill(null); // next[i] = successor on level i
  }
}

class Skiplist {
  constructor() {
    this.head = new SkipNode(-1, MAX_LEVEL);
    this.level = 1; // number of levels currently in use
  }

  // For every level, the last node whose value is < target.
  predecessors(target) {
    const update = new Array(MAX_LEVEL).fill(this.head);
    let cur = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (cur.next[i] !== null && cur.next[i].val < target) cur = cur.next[i];
      update[i] = cur;
    }
    return update;
  }

  /** @param {number} target @return {boolean} */
  search(target) {
    const cand = this.predecessors(target)[0].next[0];
    return cand !== null && cand.val === target;
  }

  /** @param {number} num @return {void} */
  add(num) {
    const update = this.predecessors(num);
    let lvl = 1;
    while (lvl < MAX_LEVEL && Math.random() < P) lvl++;
    if (lvl > this.level) this.level = lvl;
    const node = new SkipNode(num, lvl);
    for (let i = 0; i < lvl; i++) {
      node.next[i] = update[i].next[i];
      update[i].next[i] = node;
    }
  }

  /** @param {number} num @return {boolean} */
  erase(num) {
    const update = this.predecessors(num);
    const node = update[0].next[0];
    if (node === null || node.val !== num) return false;
    for (let i = 0; i < node.next.length; i++) {
      if (update[i].next[i] === node) update[i].next[i] = node.next[i];
    }
    while (this.level > 1 && this.head.next[this.level - 1] === null) this.level--;
    return true;
  }
}

module.exports = { Skiplist };
