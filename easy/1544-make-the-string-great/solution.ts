export function makeGood(s: string): string {
  const stack: string[] = [];
  for (const ch of s) {
    // same letter, opposite case: their codes differ by exactly 32
    if (stack.length && Math.abs(stack[stack.length - 1].charCodeAt(0) - ch.charCodeAt(0)) === 32) stack.pop();
    else stack.push(ch);
  }
  return stack.join("");
}
