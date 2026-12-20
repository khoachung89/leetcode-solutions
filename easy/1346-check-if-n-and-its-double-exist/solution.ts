export function checkIfExist(arr: number[]): boolean {
  const seen = new Set<number>();
  for (const x of arr) {
    // x pairs with an earlier value that is its double or its half.
    if (seen.has(2 * x) || (x % 2 === 0 && seen.has(x / 2))) return true;
    seen.add(x);
  }
  return false;
}
