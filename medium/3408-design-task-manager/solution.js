// Max-heap of [priority, taskId, userId] ordered by priority, then taskId.
class Heap {
  constructor() {
    this.a = [];
  }
  static higher(x, y) {
    return x[0] !== y[0] ? x[0] > y[0] : x[1] > y[1];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!Heap.higher(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let b = i;
        if (l < a.length && Heap.higher(a[l], a[b])) b = l;
        if (r < a.length && Heap.higher(a[r], a[b])) b = r;
        if (b === i) break;
        [a[i], a[b]] = [a[b], a[i]];
        i = b;
      }
    }
    return top;
  }
  get size() {
    return this.a.length;
  }
}

class TaskManager {
  /**
   * @param {number[][]} tasks
   */
  constructor(tasks) {
    this.info = new Map(); // taskId -> [userId, priority], the live state
    this.heap = new Heap(); // stale entries are skipped lazily
    for (const [userId, taskId, priority] of tasks) this.add(userId, taskId, priority);
  }

  add(userId, taskId, priority) {
    this.info.set(taskId, [userId, priority]);
    this.heap.push([priority, taskId, userId]);
  }

  edit(taskId, newPriority) {
    this.add(this.info.get(taskId)[0], taskId, newPriority); // the old heap entry becomes stale
  }

  rmv(taskId) {
    this.info.delete(taskId);
  }

  execTopTask() {
    while (this.heap.size > 0) {
      const [priority, taskId, userId] = this.heap.pop();
      const cur = this.info.get(taskId);
      if (cur && cur[0] === userId && cur[1] === priority) {
        this.info.delete(taskId);
        return userId;
      }
    }
    return -1;
  }
}

module.exports = { TaskManager };
