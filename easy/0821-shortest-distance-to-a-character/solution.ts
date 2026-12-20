export function shortestToChar(s: string, c: string): number[] {
  const n = s.length;
  const answer: number[] = new Array(n);
  // Left to right: distance to the nearest c on the left.
  let last = -n;
  for (let i = 0; i < n; i++) {
    if (s[i] === c) last = i;
    answer[i] = i - last;
  }
  // Right to left: keep the smaller of that and the nearest c on the right.
  last = 2 * n;
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === c) last = i;
    answer[i] = Math.min(answer[i], last - i);
  }
  return answer;
}
