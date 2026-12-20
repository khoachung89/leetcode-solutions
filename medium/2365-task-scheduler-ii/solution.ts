export function taskSchedulerII(tasks: number[], space: number): number {
  const nextFree = new Map<number, number>(); // task type -> first day it may run again
  let day = 0;
  for (const t of tasks) {
    day = Math.max(day + 1, nextFree.get(t) ?? 0);
    nextFree.set(t, day + space + 1);
  }
  return day;
}
