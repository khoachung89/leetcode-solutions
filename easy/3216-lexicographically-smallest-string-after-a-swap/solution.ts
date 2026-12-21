export function getSmallestString(s: string): string {
  const chars = s.split("");
  for (let i = 0; i + 1 < chars.length; i++) {
    const a = chars[i].charCodeAt(0), b = chars[i + 1].charCodeAt(0);
    // the earliest improvable position wins: same parity and a larger digit before a smaller one
    if ((a - b) % 2 === 0 && a > b) {
      [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
      break;
    }
  }
  return chars.join("");
}
