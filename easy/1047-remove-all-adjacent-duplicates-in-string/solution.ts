export function removeDuplicates(s: string): string {
  const stack: string[] = [];
  for (const c of s) {
    if (stack.length && stack[stack.length - 1] === c) {
      stack.pop(); // c cancels the character just before it
    } else {
      stack.push(c);
    }
  }
  return stack.join("");
}
