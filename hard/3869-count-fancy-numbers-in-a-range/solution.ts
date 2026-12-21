export function countFancy(l: number, r: number): number {
  const MAXS = 9 * 16; // largest digit sum of a number with at most 16 digits
  const isGood = (x: number): boolean => {
    const s = String(x);
    if (s.length === 1) return true;
    let inc = true;
    let dec = true;
    for (let i = 0; i + 1 < s.length; i++) {
      if (!(s[i] < s[i + 1])) inc = false;
      if (!(s[i] > s[i + 1])) dec = false;
    }
    return inc || dec;
  };
  const goodSum: boolean[] = [];
  for (let t = 0; t <= MAXS; t++) goodSum.push(isGood(t));

  // ways[m][t]: strings of m digits (leading zeros allowed) whose digits add up to t
  const ways: number[][] = [];
  for (let m = 0; m <= 16; m++) ways.push(new Array(MAXS + 1).fill(0));
  ways[0][0] = 1;
  for (let m = 1; m <= 16; m++) {
    for (let t = 0; t <= MAXS; t++) {
      if (ways[m - 1][t] === 0) continue;
      for (let d = 0; d <= 9 && t + d <= MAXS; d++) ways[m][t + d] += ways[m - 1][t];
    }
  }

  // how many integers in [0, n] have a good digit sum
  const countGoodSum = (n: number): number => {
    if (n < 0) return 0;
    const digits = String(n).split("").map(Number);
    let total = 0;
    let prefix = 0;
    for (let i = 0; i < digits.length; i++) {
      const m = digits.length - i - 1;
      for (let d = 0; d < digits[i]; d++) {
        const base = prefix + d;
        for (let t = 0; base + t <= MAXS; t++) {
          if (ways[m][t] !== 0 && goodSum[base + t]) total += ways[m][t];
        }
      }
      prefix += digits[i];
    }
    if (goodSum[prefix]) total += 1; // n itself
    return total;
  };

  let result = countGoodSum(r) - countGoodSum(l - 1);

  // good numbers are few (about a thousand): add those whose digit sum is not good
  const goods: number[] = [];
  const rising = (x: number, last: number): void => {
    goods.push(x);
    for (let d = last + 1; d <= 9; d++) rising(x * 10 + d, d);
  };
  const falling = (x: number, last: number, length: number): void => {
    if (length >= 2) goods.push(x); // single digits were already listed by rising
    for (let d = 0; d < last; d++) falling(x * 10 + d, d, length + 1);
  };
  for (let d = 1; d <= 9; d++) {
    rising(d, d);
    falling(d, d, 1);
  }
  for (const g of goods) {
    if (g < l || g > r) continue;
    let s = 0;
    for (let x = g; x > 0; x = Math.floor(x / 10)) s += x % 10;
    if (!goodSum[s]) result++;
  }
  return result;
}
