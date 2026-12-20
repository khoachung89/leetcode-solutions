export function numJewelsInStones(jewels: string, stones: string): number {
  const kinds = new Set(jewels); // O(1) membership test per stone
  let count = 0;
  for (const c of stones) if (kinds.has(c)) count++;
  return count;
}
