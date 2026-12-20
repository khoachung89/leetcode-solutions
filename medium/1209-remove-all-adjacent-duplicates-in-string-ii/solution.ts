export function removeDuplicates(s: string, k: number): string {
  const stack: [string, number][] = []; // [character, length of its run at the top]
  for (const ch of s) {
    const top = stack[stack.length - 1];
    if (top && top[0] === ch) {
      if (++top[1] === k) stack.pop();
    } else {
      stack.push([ch, 1]);
    }
  }
  return stack.map(([ch, cnt]) => ch.repeat(cnt)).join("");
}
