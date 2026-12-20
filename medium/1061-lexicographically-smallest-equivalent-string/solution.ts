export function smallestEquivalentString(s1: string, s2: string, baseStr: string): string {
  // Union-find over the 26 letters; the root of each group is always its
  // smallest letter, so find(c) is the best replacement for c.
  const parent: number[] = Array.from({ length: 26 }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  for (let i = 0; i < s1.length; i++) {
    const ra = find(s1.charCodeAt(i) - 97);
    const rb = find(s2.charCodeAt(i) - 97);
    if (ra !== rb) parent[Math.max(ra, rb)] = Math.min(ra, rb); // smaller letter is the root
  }
  let out = "";
  for (const c of baseStr) out += String.fromCharCode(find(c.charCodeAt(0) - 97) + 97);
  return out;
}
