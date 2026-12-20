/**
 * @param {number[]} apples
 * @param {number[]} days
 * @return {number}
 */
var eatenApples = function (apples, days) {
  // Binary min-heap of [rotDay, count], ordered by rotDay.
  const heap = [];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let s = i;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[s], heap[i]] = [heap[i], heap[s]];
        i = s;
      }
    }
    return top;
  };

  const n = apples.length;
  let eaten = 0;
  let day = 0;
  while (day < n || heap.length) {
    if (day < n && apples[day] > 0) push([day + days[day], apples[day]]);
    while (heap.length && (heap[0][0] <= day || heap[0][1] === 0)) pop(); // rotten or used up
    if (!heap.length) {
      day++;
      continue;
    }
    if (day < n) {
      heap[0][1]--; // eat one from the batch that rots first
      eaten++;
      day++;
    } else {
      // No new apples arrive: eat from this batch until it rots or runs out.
      const [rot, count] = pop();
      const take = Math.min(count, rot - day);
      eaten += take;
      day += take;
    }
  }
  return eaten;
};

module.exports = { eatenApples };
