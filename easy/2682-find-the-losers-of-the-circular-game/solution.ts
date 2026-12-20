export function circularGameLosers(n: number, k: number): number[] {
  const got: boolean[] = new Array(n).fill(false); // got[i]: friend i + 1 has held the ball
  let pos = 0;
  let step = 1;
  while (!got[pos]) {
    got[pos] = true;
    pos = (pos + step * k) % n;
    step++;
  }
  const losers: number[] = [];
  for (let i = 0; i < n; i++) if (!got[i]) losers.push(i + 1);
  return losers;
}
