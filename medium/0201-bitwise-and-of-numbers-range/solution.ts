export function rangeBitwiseAnd(left: number, right: number): number {
  // The answer is the common binary prefix of left and right, followed by zeros.
  let shift = 0;
  while (left !== right) {
    left >>= 1;
    right >>= 1;
    shift++;
  }
  return left << shift;
}
