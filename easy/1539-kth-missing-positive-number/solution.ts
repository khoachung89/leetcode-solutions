export function findKthPositive(arr: number[], k: number): number {
  // Before index i, arr[i] - (i + 1) positive numbers are missing.
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] - mid - 1 < k) lo = mid + 1;
    else hi = mid;
  }
  // lo elements of arr lie below the answer, so it is k + lo.
  return lo + k;
}
