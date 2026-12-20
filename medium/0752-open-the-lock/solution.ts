export function openLock(deadends: string[], target: string): number {
  const seen = new Set<string>(deadends);
  if (seen.has("0000")) return -1;
  seen.add("0000");
  let queue: string[] = ["0000"];
  let steps = 0;
  while (queue.length) {
    const next: string[] = [];
    for (const cur of queue) {
      if (cur === target) return steps;
      for (let i = 0; i < 4; i++) {
        const d = cur.charCodeAt(i) - 48;
        for (const nd of [(d + 1) % 10, (d + 9) % 10]) {
          const nxt = cur.slice(0, i) + nd + cur.slice(i + 1);
          if (!seen.has(nxt)) {
            seen.add(nxt);
            next.push(nxt);
          }
        }
      }
    }
    queue = next;
    steps++;
  }
  return -1;
}
