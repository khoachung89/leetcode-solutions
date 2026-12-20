export function canReach(arr: number[], start: number): boolean {
  // BFS over indexes; each index has at most two outgoing jumps.
  const n = arr.length;
  const seen: boolean[] = new Array<boolean>(n).fill(false);
  seen[start] = true;
  const queue: number[] = [start];
  for (let h = 0; h < queue.length; h++) {
    const i = queue[h];
    if (arr[i] === 0) return true;
    for (const j of [i + arr[i], i - arr[i]]) {
      if (j >= 0 && j < n && !seen[j]) {
        seen[j] = true;
        queue.push(j);
      }
    }
  }
  return false;
}
