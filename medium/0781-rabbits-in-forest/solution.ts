export function numRabbits(answers: number[]): number {
  // A rabbit answering a belongs to a colour group of exactly a + 1 rabbits.
  // c rabbits giving the same answer a fill ceil(c / (a + 1)) such groups.
  const count = new Map<number, number>();
  for (const a of answers) count.set(a, (count.get(a) ?? 0) + 1);
  let total = 0;
  for (const [a, c] of count) {
    const size = a + 1;
    const groups = Math.floor((c + size - 1) / size);
    total += groups * size;
  }
  return total;
}
