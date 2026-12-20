export function removeStars(s: string): string {
  const stack: string[] = [];
  for (const ch of s) {
    if (ch === "*") stack.pop(); // the star removes the closest kept character on its left
    else stack.push(ch);
  }
  return stack.join("");
}
