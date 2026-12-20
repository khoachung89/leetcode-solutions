export function removeDuplicateLetters(s: string): string {
  const last = new Map<string, number>(); // last position of every letter
  for (let i = 0; i < s.length; i++) last.set(s[i], i);
  const stack: string[] = [];
  const inStack = new Set<string>();
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStack.has(ch)) continue; // already placed at its best spot
    // Pop bigger letters that will appear again later: placing ch first is smaller.
    while (stack.length && stack[stack.length - 1] > ch && last.get(stack[stack.length - 1])! > i) {
      inStack.delete(stack.pop()!);
    }
    stack.push(ch);
    inStack.add(ch);
  }
  return stack.join("");
}
