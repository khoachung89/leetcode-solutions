export function checkStrings(s1: string, s2: string): boolean {
  // Any permutation of the even indexes (and of the odd indexes) is reachable,
  // so compare letter counts separately for each parity.
  const cnt: number[][] = [new Array(26).fill(0), new Array(26).fill(0)];
  for (let i = 0; i < s1.length; i++) {
    cnt[i & 1][s1.charCodeAt(i) - 97]++;
    cnt[i & 1][s2.charCodeAt(i) - 97]--;
  }
  return cnt.every((row) => row.every((c) => c === 0));
}
