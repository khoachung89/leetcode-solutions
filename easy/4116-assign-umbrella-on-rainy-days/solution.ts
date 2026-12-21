export function assignUmbrella(rain: number[]): string[] {
  const n = rain.length;
  let alice = 0, bob = 0;
  const res: string[] = [];
  for (let i = 0; i < n; i++) {
    const needBob = rain[i] === 1;
    const needAlice = needBob && i + 1 < n && rain[i + 1] === 1;
    if (needAlice && alice <= bob) {
      res.push("Alice");
      alice++;
    } else if (needBob) {
      res.push("Bob");
      bob++;
    } else {
      res.push("None");
    }
  }
  return res;
}
