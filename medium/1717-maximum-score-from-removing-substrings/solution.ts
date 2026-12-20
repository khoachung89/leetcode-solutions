export function maximumGain(s: string, x: number, y: number): number {
  // Remove the more valuable pair first: first + second scores `big`.
  const first = x >= y ? "a" : "b";
  const second = x >= y ? "b" : "a";
  const big = Math.max(x, y);
  const small = Math.min(x, y);
  let total = 0;
  let cntFirst = 0;
  let cntSecond = 0; // unmatched letters in the current a/b segment
  for (let i = 0; i <= s.length; i++) {
    const c = i < s.length ? s[i] : "#";
    if (c === first) {
      cntFirst++;
    } else if (c === second) {
      if (cntFirst > 0) {
        cntFirst--;
        total += big;
      } else {
        cntSecond++;
      }
    } else {
      // What is left looks like second...second first...first: pair them the other way.
      total += Math.min(cntFirst, cntSecond) * small;
      cntFirst = 0;
      cntSecond = 0;
    }
  }
  return total;
}
