export function sortPeople(names: string[], heights: number[]): string[] {
  // Sort indexes by height, tallest first (heights are distinct), then read the names.
  const order = names.map((_, i) => i);
  order.sort((a, b) => heights[b] - heights[a]);
  return order.map((i) => names[i]);
}
