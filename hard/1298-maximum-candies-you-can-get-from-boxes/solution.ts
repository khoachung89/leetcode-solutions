export function maxCandies(
  status: number[],
  candies: number[],
  keys: number[][],
  containedBoxes: number[][],
  initialBoxes: number[],
): number {
  const n = status.length;
  const hasBox = new Array<boolean>(n).fill(false); // we hold the box
  const canOpen = status.map((s) => s === 1); // open already, or we hold its key
  const opened = new Array<boolean>(n).fill(false); // already pushed to the queue
  const queue: number[] = [];
  const tryOpen = (b: number): void => {
    if (hasBox[b] && canOpen[b] && !opened[b]) {
      opened[b] = true;
      queue.push(b);
    }
  };
  for (const b of initialBoxes) {
    hasBox[b] = true;
    tryOpen(b);
  }
  let total = 0;
  for (let head = 0; head < queue.length; head++) {
    const b = queue[head];
    total += candies[b];
    for (const k of keys[b]) { // a key may unlock a box we already hold
      canOpen[k] = true;
      tryOpen(k);
    }
    for (const inner of containedBoxes[b]) { // a found box may already be unlockable
      hasBox[inner] = true;
      tryOpen(inner);
    }
  }
  return total;
}
