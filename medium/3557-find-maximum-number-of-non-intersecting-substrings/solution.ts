export function maxSubstrings(word: string): number {
  let first = new Map<string, number>(); // letter -> first index since the last chosen substring
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const f = first.get(ch);
    if (f === undefined) first.set(ch, i);
    else if (i - f + 1 >= 4) {
      // Earliest possible end of a valid piece: take it and start afresh.
      count++;
      first = new Map();
    }
  }
  return count;
}
