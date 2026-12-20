export function distributeCandies(candies: number, num_people: number): number[] {
  const result: number[] = new Array(num_people).fill(0);
  let give = 1; // size of the next handout
  for (let i = 0; candies > 0; i++) {
    const amount = Math.min(give, candies);
    result[i % num_people] += amount;
    candies -= amount;
    give++;
  }
  return result;
}
