export function longestPalindrome(s: string): number {
  const counts = new Map<string, number>();
  for (const ch of s) counts.set(ch, (counts.get(ch) || 0) + 1);
  let length = 0;
  let hasOdd = false;
  for (const count of counts.values()) {
    length += count - (count % 2);
    if (count % 2) hasOdd = true;
  }
  return length + (hasOdd ? 1 : 0);
}
