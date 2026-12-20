export function replaceElements(arr: number[]): number[] {
  let best = -1; // largest value seen to the right; -1 for the last position
  for (let i = arr.length - 1; i >= 0; i--) {
    const cur = arr[i];
    arr[i] = best;
    best = Math.max(best, cur);
  }
  return arr;
}
