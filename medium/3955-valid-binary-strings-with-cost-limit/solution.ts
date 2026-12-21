export function generateValidStrings(n: number, k: number): string[] {
  const result: string[] = [];
  const chars: string[] = [];
  const build = (i: number, cost: number, prevOne: boolean): void => {
    if (i === n) { result.push(chars.join("")); return; }
    chars.push("0");
    build(i + 1, cost, false);
    chars.pop();
    if (!prevOne && cost + i <= k) {
      chars.push("1");
      build(i + 1, cost + i, true);
      chars.pop();
    }
  };
  build(0, 0, false);
  return result;
}
