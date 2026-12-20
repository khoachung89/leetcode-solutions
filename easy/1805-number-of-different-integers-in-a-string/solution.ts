export function numDifferentIntegers(word: string): number {
  const seen = new Set<string>();
  const isDigit = (c: string): boolean => c >= "0" && c <= "9";
  const n = word.length;
  let i = 0;
  while (i < n) {
    if (!isDigit(word[i])) {
      i++;
      continue;
    }
    let j = i;
    while (j < n && isDigit(word[j])) j++;
    while (i < j - 1 && word[i] === "0") i++; // drop leading zeros, keep one digit
    seen.add(word.slice(i, j));
    i = j;
  }
  return seen.size;
}
