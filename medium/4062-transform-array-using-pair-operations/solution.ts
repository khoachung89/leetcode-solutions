export function canTransform(source: number[], target: number[]): boolean {
  // The total is invariant under the operation, and any array with the same total is reachable.
  let a = 0;
  let b = 0;
  for (const x of source) a += x;
  for (const x of target) b += x;
  return a === b; // sums stay below 2^53, so doubles are exact
}
