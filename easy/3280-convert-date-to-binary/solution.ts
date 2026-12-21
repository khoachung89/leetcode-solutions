export function convertDateToBinary(date: string): string {
  // each part becomes its binary form without leading zeros
  return date
    .split("-")
    .map((part) => parseInt(part, 10).toString(2))
    .join("-");
}
