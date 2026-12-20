export function doesValidArrayExist(derived: number[]): boolean {
  // Every original bit appears in exactly two derived values,
  // so the XOR of all derived values must be 0.
  let x = 0;
  for (const d of derived) x ^= d;
  return x === 0;
}
