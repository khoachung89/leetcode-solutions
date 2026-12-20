export function alertNames(keyName: string[], keyTime: string[]): string[] {
  // Group every badge use by worker, as minutes since midnight.
  const uses = new Map<string, number[]>();
  for (let i = 0; i < keyName.length; i++) {
    const t = keyTime[i];
    const minutes = Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
    if (!uses.has(keyName[i])) uses.set(keyName[i], []);
    uses.get(keyName[i])!.push(minutes);
  }
  const result: string[] = [];
  for (const [name, times] of uses) {
    times.sort((x, y) => x - y);
    // Three uses within an hour exist iff some use and the one two places later are <= 60 apart.
    for (let i = 2; i < times.length; i++) {
      if (times[i] - times[i - 2] <= 60) {
        result.push(name);
        break;
      }
    }
  }
  result.sort((x, y) => (x < y ? -1 : x > y ? 1 : 0));
  return result;
}
