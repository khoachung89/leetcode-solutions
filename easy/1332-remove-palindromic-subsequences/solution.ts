export function removePalindromeSub(s: string): number {
  if (s.length === 0) return 0;
  for (let i = 0, j = s.length - 1; i < j; i++, j--) {
    if (s[i] !== s[j]) return 2;
  }
  return 1;
}
