export function earliestAndLatest(n: number, firstPlayer: number, secondPlayer: number): number[] {
  const memo = new Map<number, [number, number]>();
  // a < b are 0-based positions of the two best players among n
  const solve = (n: number, a: number, b: number): [number, number] => {
    if (a + b === n - 1) return [1, 1]; // they face each other this round
    const key = (n * 32 + a) * 32 + b;
    const cached = memo.get(key);
    if (cached !== undefined) return cached;
    const pairs = n >> 1;
    let earliest = Infinity, latest = 0;
    for (let mask = 0; mask < 1 << pairs; mask++) {
      let newA = 0, newB = 0, valid = true;
      for (let i = 0; i < pairs; i++) {
        const lo = i, hi = n - 1 - i;
        const lowWins = ((mask >> i) & 1) === 1;
        // the two best players always win their matches
        if ((lo === a || lo === b) && !lowWins) { valid = false; break; }
        if ((hi === a || hi === b) && lowWins) { valid = false; break; }
        const w = lowWins ? lo : hi;
        if (w < a) newA++;
        if (w < b) newB++;
      }
      if (!valid) continue;
      if (n % 2 === 1) { // the middle player advances without playing
        const mid = n >> 1;
        if (mid < a) newA++;
        if (mid < b) newB++;
      }
      const [e, l] = solve((n + 1) >> 1, newA, newB);
      earliest = Math.min(earliest, e + 1);
      latest = Math.max(latest, l + 1);
    }
    const res: [number, number] = [earliest, latest];
    memo.set(key, res);
    return res;
  };
  return solve(n, firstPlayer - 1, secondPlayer - 1);
}
