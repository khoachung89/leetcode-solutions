export function findComplement(num: number): number {
  let mask = 1;
  while (mask < num) mask = (mask << 1) | 1; // all ones, as wide as num
  return num ^ mask;
}
