export function nextGreatestLetter(letters: string[], target: string): string {
  let lo = 0, hi = letters.length; // first index with letters[i] > target
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (letters[mid] <= target) lo = mid + 1;
    else hi = mid;
  }
  return letters[lo % letters.length];
}
