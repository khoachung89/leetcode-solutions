export function findClosestElements(arr: number[], k: number, x: number): number[] {
  // Binary search the start of the length-k window, lo in [0, n - k].
  let lo = 0;
  let hi = arr.length - k;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    // If arr[mid] is farther from x than arr[mid + k], the window must start right of mid.
    if (x - arr[mid] > arr[mid + k] - x) lo = mid + 1;
    else hi = mid;
  }
  return arr.slice(lo, lo + k);
}
