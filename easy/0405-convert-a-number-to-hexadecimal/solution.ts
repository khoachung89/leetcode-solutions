export function toHex(num: number): string {
  if (num === 0) return "0";
  const digits = "0123456789abcdef";
  let x = num >>> 0; // 32-bit two's complement view
  let out = "";
  while (x !== 0) {
    out = digits[x & 15] + out;
    x >>>= 4;
  }
  return out;
}
