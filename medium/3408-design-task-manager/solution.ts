type Entry = [number, number, number]; // [priority, taskId, userId]

// Max-heap ordered by priority, then taskId.
class Heap {
  private a: Entry[] = [];
  private static higher(x: Entry, y: Entry): boolean {
    return x[0] !== y[0] ? x[0] > y[0] : x[1] > y[1];
  }
  push(v: Entry): void {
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
  pop(): Entry {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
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
  get size(): number {
    return this.a.length;
  }
}

export class TaskManager {
  private info = new Map<number, [number, number]>(); // taskId -> [userId, priority], the live state
  private heap = new Heap(); // stale entries are skipped lazily

  constructor(tasks: number[][]) {
    for (const [userId, taskId, priority] of tasks) this.add(userId, taskId, priority);
  }

  add(userId: number, taskId: number, priority: number): void {
    this.info.set(taskId, [userId, priority]);
    this.heap.push([priority, taskId, userId]);
  }

  edit(taskId: number, newPriority: number): void {
    this.add(this.info.get(taskId)![0], taskId, newPriority); // the old heap entry becomes stale
  }

  rmv(taskId: number): void {
    this.info.delete(taskId);
  }

  execTopTask(): number {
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
