export function minJumps(arr: number[]): number {
  const n = arr.length;
  if (n === 1) return 0;
  const same = new Map<number, number[]>(); // value -> every index holding it
  for (let i = 0; i < n; i++) {
    if (!same.has(arr[i])) same.set(arr[i], []);
    same.get(arr[i])!.push(i);
  }
  const dist: number[] = new Array(n).fill(-1);
  dist[0] = 0;
  const queue: number[] = [0];
  for (let head = 0; head < queue.length; head++) {
    const i = queue[head];
    const next = same.get(arr[i]) ?? [];
    same.delete(arr[i]); // use each value group once, then forget it
    next.push(i - 1, i + 1);
    for (const j of next) {
      if (j >= 0 && j < n && dist[j] === -1) {
        dist[j] = dist[i] + 1;
        if (j === n - 1) return dist[j];
        queue.push(j);
      }
    }
  }
  return dist[n - 1];
}
