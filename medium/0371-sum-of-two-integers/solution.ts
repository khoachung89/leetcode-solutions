export function getSum(a: number, b: number): number {
  // JS bitwise operators already work on signed 32-bit integers.
  while (b !== 0) {
    const carry = (a & b) << 1; // positions that produce a carry
    a = a ^ b; // sum without the carries
    b = carry;
  }
  return a;
}
