export function exclusiveTime(n: number, logs: string[]): number[] {
  const res: number[] = new Array(n).fill(0);
  const stack: number[] = []; // ids of functions that have started but not ended
  let prev = 0; // start of the time slice not yet charged to anyone
  for (const log of logs) {
    const [idStr, kind, ts] = log.split(":");
    const id = Number(idStr);
    const t = Number(ts);
    if (kind === "start") {
      if (stack.length) res[stack[stack.length - 1]] += t - prev; // running function owns [prev, t)
      stack.push(id);
      prev = t;
    } else {
      res[stack.pop()!] += t - prev + 1; // an end time covers the whole unit t
      prev = t + 1;
    }
  }
  return res;
}
