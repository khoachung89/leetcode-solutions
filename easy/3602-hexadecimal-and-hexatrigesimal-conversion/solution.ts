export function concatHex36(n: number): string {
  const digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const toBase = (x: number, b: number): string => {
    if (x === 0) return "0";
    let out = "";
    while (x > 0) {
      out = digits[x % b] + out;
      x = Math.floor(x / b);
    }
    return out;
  };
  return toBase(n * n, 16) + toBase(n * n * n, 36);
}
