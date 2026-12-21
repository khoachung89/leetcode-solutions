// min-heap of [negPriority, id]: highest priority first, then smallest id
function less(a, b) {
  return a[0] !== b[0] ? a[0] < b[0] : a[1] < b[1];
}

class EventManager {
  /**
   * @param {number[][]} events
   */
  constructor(events) {
    this.priority = new Map(); // active event id -> current priority
    this.heap = []; // entries may be stale
    for (const [id, pr] of events) {
      this.priority.set(id, pr);
      this.push([-pr, id]);
    }
  }

  /**
   * @param {number} eventId
   * @param {number} newPriority
   * @return {void}
   */
  updatePriority(eventId, newPriority) {
    // push a fresh entry; the old one becomes stale and is skipped later
    this.priority.set(eventId, newPriority);
    this.push([-newPriority, eventId]);
  }

  /**
   * @return {number}
   */
  pollHighest() {
    while (this.heap.length > 0) {
      const [neg, id] = this.pop();
      if (this.priority.get(id) === -neg) {
        this.priority.delete(id);
        return id;
      }
    }
    return -1;
  }

  push(item) {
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

  pop() {
    const h = this.heap;
    const top = h[0];
    const last = h.pop();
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

module.exports = { EventManager };
