export function occurrencesOfElement(nums: number[], queries: number[], x: number): number[] {
  const positions: number[] = [];
  nums.forEach((v, i) => {
    if (v === x) positions.push(i);
  });
  return queries.map((q) => (q <= positions.length ? positions[q - 1] : -1));
}
