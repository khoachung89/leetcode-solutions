export function reverseByType(s: string): string {
  const isLetter = (c: string) => c >= "a" && c <= "z";
  const letters: string[] = [], others: string[] = [];
  for (const c of s) (isLetter(c) ? letters : others).push(c);
  let res = "";
  for (const c of s) res += isLetter(c) ? letters.pop()! : others.pop()!;
  return res;
}
