export function canMakePalindromeQueries(s: string, queries: number[][]): boolean[] {
  const n = s.length, half = n >> 1;
  // pre1/pre2: flat prefix letter counts of the first half and of the reversed second half.
  const pre1 = new Int32Array((half + 1) * 26), pre2 = new Int32Array((half + 1) * 26);
  const mis = new Int32Array(half + 1);
  for (let i = 0; i < half; i++) {
    for (let k = 0; k < 26; k++) {
      pre1[(i + 1) * 26 + k] = pre1[i * 26 + k];
      pre2[(i + 1) * 26 + k] = pre2[i * 26 + k];
    }
    const x = s.charCodeAt(i) - 97, y = s.charCodeAt(n - 1 - i) - 97;
    pre1[(i + 1) * 26 + x]++;
    pre2[(i + 1) * 26 + y]++;
    mis[i + 1] = mis[i] + (x !== y ? 1 : 0);
  }
  const cnt = (pre: Int32Array, l: number, r: number): number[] => {
    const out = new Array<number>(26).fill(0);
    if (l > r) return out;
    for (let k = 0; k < 26; k++) out[k] = pre[(r + 1) * 26 + k] - pre[l * 26 + k];
    return out;
  };
  const bad = (l: number, r: number): number => (l <= r ? mis[r + 1] - mis[l] : 0);
  const same = (x: number[], y: number[]): boolean => x.every((v, k) => v === y[k]);
  const minus = (x: number[], y: number[]): number[] | null => {
    const out = x.map((v, k) => v - y[k]);
    return out.every((v) => v >= 0) ? out : null;
  };
  const res: boolean[] = [];
  for (const [a, b, c0, d0] of queries) {
    const c = n - 1 - d0, d = n - 1 - c0; // second interval in reversed-half coordinates
    const outside = mis[half] - bad(a, b) - bad(c, d) + bad(Math.max(a, c), Math.min(b, d));
    if (outside > 0) res.push(false);
    else if (b < c || d < a) res.push(same(cnt(pre1, a, b), cnt(pre2, a, b)) && same(cnt(pre1, c, d), cnt(pre2, c, d)));
    else if (a <= c && d <= b) res.push(same(cnt(pre1, a, b), cnt(pre2, a, b)));
    else if (c <= a && b <= d) res.push(same(cnt(pre1, c, d), cnt(pre2, c, d)));
    else if (a < c) {
      const x = minus(cnt(pre1, a, b), cnt(pre2, a, c - 1));
      const y = minus(cnt(pre2, c, d), cnt(pre1, b + 1, d));
      res.push(x !== null && y !== null && same(x, y));
    } else {
      const x = minus(cnt(pre2, c, d), cnt(pre1, c, a - 1));
      const y = minus(cnt(pre1, a, b), cnt(pre2, d + 1, b));
      res.push(x !== null && y !== null && same(x, y));
    }
  }
  return res;
}
