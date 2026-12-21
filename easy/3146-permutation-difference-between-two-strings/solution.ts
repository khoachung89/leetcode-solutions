export function findPermutationDifference(s: string, t: string): number {
  const pos = new Array<number>(26).fill(0);
  for (let i = 0; i < s.length; i++) pos[s.charCodeAt(i) - 97] = i;
  let total = 0;
  for (let j = 0; j < t.length; j++) total += Math.abs(pos[t.charCodeAt(j) - 97] - j);
  return total;
}
