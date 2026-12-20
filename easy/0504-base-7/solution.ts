export function convertToBase7(num: number): string {
  if (num === 0) return "0";
  let n = Math.abs(num);
  const digits: string[] = [];
  while (n > 0) {
    digits.push(String(n % 7)); // least significant digit first
    n = Math.floor(n / 7);
  }
  if (num < 0) digits.push("-");
  return digits.reverse().join("");
}
