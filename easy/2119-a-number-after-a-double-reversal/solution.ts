export function isSameAfterReversals(num: number): boolean {
  // Only trailing zeros are lost by a reversal; 0 itself has none to lose.
  return num === 0 || num % 10 !== 0;
}
