export function maxRepeating(sequence: string, word: string): number {
  // If word repeated k times is a substring, so is word repeated k - 1 times,
  // so grow k until the repetition is no longer found.
  let k = 0;
  let rep = word;
  while (sequence.includes(rep)) {
    k++;
    rep += word;
  }
  return k;
}
