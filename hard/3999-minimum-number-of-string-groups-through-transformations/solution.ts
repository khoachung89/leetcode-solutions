/** Smallest rotation of s, found with the two-candidate scan in O(s.length). */
function leastRotation(s: string): string {
  const n = s.length;
  let i = 0;
  let j = 1;
  let k = 0;
  while (i < n && j < n && k < n) {
    const a = s[(i + k) % n];
    const b = s[(j + k) % n];
    if (a === b) {
      k++;
      continue;
    }
    if (a > b) i += k + 1;
    else j += k + 1;
    if (i === j) j++;
    k = 0;
  }
  const start = Math.min(i, j);
  return s.slice(start) + s.slice(0, start);
}

export function minimumGroups(words: string[]): number {
  // A class is named by the smallest rotation of the even part and that of the odd part.
  const keys = new Set<string>();
  for (const w of words) {
    let even = "";
    let odd = "";
    for (let i = 0; i < w.length; i++) {
      if (i % 2 === 0) even += w[i];
      else odd += w[i];
    }
    keys.add(leastRotation(even) + "|" + leastRotation(odd));
  }
  return keys.size;
}
