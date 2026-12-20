export function removeTrailingZeros(num: string): string {
  let end = num.length;
  while (end > 0 && num[end - 1] === "0") end--;
  return num.substring(0, end);
}
