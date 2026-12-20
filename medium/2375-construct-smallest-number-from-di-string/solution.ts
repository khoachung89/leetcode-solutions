export function smallestNumber(pattern: string): string {
  let out = "";
  const stack: string[] = [];
  for (let i = 0; i <= pattern.length; i++) {
    stack.push(String(i + 1));
    // an 'I' (or the end) closes a run of 'D's: flush it in reverse
    if (i === pattern.length || pattern[i] === "I") {
      while (stack.length) out += stack.pop();
    }
  }
  return out;
}
