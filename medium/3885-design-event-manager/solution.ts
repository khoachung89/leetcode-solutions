type Entry = [number, number]; // [negPriority, id]

// highest priority first, then smallest id
function less(a: Entry, b: Entry): boolean {
  return a[0] !== b[0] ? a[0] < b[0] : a[1] < b[1];
}

export class EventManager {
  private priority = new Map<number, number>(); // active event id -> current priority
  private heap: Entry[] = []; // entries may be stale

  constructor(events: number[][]) {
    for (const [id, pr] of events) {
      this.priority.set(id, pr);
      this.push([-pr, id]);
    }
  }

  updatePriority(eventId: number, newPriority: number): void {
    // push a fresh entry; the old one becomes stale and is skipped later
    this.priority.set(eventId, newPriority);
    this.push([-newPriority, eventId]);
  }

  pollHighest(): number {
    while (this.heap.length > 0) {
      const [neg, id] = this.pop();
      if (this.priority.get(id) === -neg) {
        this.priority.delete(id);
        return id;
      }
    }
    return -1;
  }

  private push(item: Entry): void {
    const h = this.heap;
    h.push(item);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!less(h[i], h[p])) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
  }

  private pop(): Entry {
    const h = this.heap;
    const top = h[0];
    const last = h.pop()!;
    if (h.length > 0) {
      h[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < h.length && less(h[l], h[m])) m = l;
        if (r < h.length && less(h[r], h[m])) m = r;
        if (m === i) break;
        [h[i], h[m]] = [h[m], h[i]];
        i = m;
      }
    }
    return top;
  }
}
