const IDX: Record<string, number> = { a: 0, e: 1, i: 2, o: 3, u: 4 };

/** Substrings holding all five vowels and at least k consonants. */
function atLeast(word: string, k: number): number {
  const cnt = [0, 0, 0, 0, 0];
  let distinct = 0, consonants = 0, left = 0, total = 0;
  for (const ch of word) {
    const v = IDX[ch];
    if (v !== undefined) { if (cnt[v]++ === 0) distinct++; } else consonants++;
    // Shrink while the window is still valid; every start before `left` then works.
    while (distinct === 5 && consonants >= k) {
      const u = IDX[word[left]];
      if (u !== undefined) { if (--cnt[u] === 0) distinct--; } else consonants--;
      left++;
    }
    total += left;
  }
  return total;
}

export function countOfSubstrings(word: string, k: number): number {
  // exactly k consonants = (at least k) - (at least k + 1)
  return atLeast(word, k) - atLeast(word, k + 1);
}
