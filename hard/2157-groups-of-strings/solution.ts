export function groupsOfStrings(words: string[]): number[] {
  // Each word is a set of letters -> a 26-bit mask. Equal masks share a node.
  const count = new Map<number, number>();
  for (const w of words) {
    let mask = 0;
    for (let c = 0; c < w.length; c++) mask |= 1 << (w.charCodeAt(c) - 97);
    count.set(mask, (count.get(mask) ?? 0) + 1);
  }
  const masks = [...count.keys()];
  const index = new Map<number, number>();
  masks.forEach((m, i) => index.set(m, i));
  const parent = masks.map((_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const union = (a: number, b: number): void => {
    const ra = find(a), rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };

  const removed = new Map<number, number>(); // mask with one letter removed -> first node seen with it
  for (let i = 0; i < masks.length; i++) {
    const m = masks[i];
    let bits = m;
    while (bits) {
      const low = bits & -bits;
      bits ^= low;
      const smaller = m ^ low;
      // Add / delete a letter: the smaller mask is itself a word.
      const j = index.get(smaller);
      if (j !== undefined) union(i, j);
      // Replace a letter: both words lose one letter and meet here.
      const k = removed.get(smaller);
      if (k === undefined) removed.set(smaller, i);
      else union(i, k);
    }
  }

  const size = new Map<number, number>();
  for (let i = 0; i < masks.length; i++) {
    const r = find(i);
    size.set(r, (size.get(r) ?? 0) + count.get(masks[i])!);
  }
  let largest = 0;
  for (const v of size.values()) largest = Math.max(largest, v);
  return [size.size, largest];
}
