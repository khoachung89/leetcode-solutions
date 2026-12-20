export function lengthOfLongestSubstring(s: string): number {
  const last = new Map<string, number>(); // char -> last index where it appeared
  let best = 0;
  let left = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    // If ch repeats inside the window, move the left edge past its old position.
    const prev = last.get(ch);
    if (prev !== undefined && prev >= left) left = prev + 1;
    last.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
