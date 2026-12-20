export function maximumNumber(num: string, change: number[]): string {
  const digits = num.split("").map(Number);
  const n = digits.length;
  let i = 0;
  // skip digits that the mapping cannot improve
  while (i < n && change[digits[i]] <= digits[i]) i++;
  // mutate while the mapping does not make the digit smaller
  while (i < n && change[digits[i]] >= digits[i]) {
    digits[i] = change[digits[i]];
    i++;
  }
  return digits.join("");
}
