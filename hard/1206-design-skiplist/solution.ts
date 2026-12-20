const MAX_LEVEL = 16; // 2^16 > 5 * 10^4 calls, enough levels for the expected sizes
const P = 0.5;

class SkipNode {
  next: (SkipNode | null)[];
  constructor(public val: number, level: number) {
    this.next = new Array<SkipNode | null>(level).fill(null); // next[i] = successor on level i
  }
}

export class Skiplist {
  private head = new SkipNode(-1, MAX_LEVEL);
  private level = 1; // number of levels currently in use

  // For every level, the last node whose value is < target.
  private predecessors(target: number): SkipNode[] {
    const update = new Array<SkipNode>(MAX_LEVEL).fill(this.head);
    let cur = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (cur.next[i] !== null && cur.next[i]!.val < target) cur = cur.next[i]!;
      update[i] = cur;
    }
    return update;
  }

  search(target: number): boolean {
    const cand = this.predecessors(target)[0].next[0];
    return cand !== null && cand.val === target;
  }

  add(num: number): void {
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

  erase(num: number): boolean {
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
