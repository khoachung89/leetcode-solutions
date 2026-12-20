export function reverseParentheses(s: string): string {
  const n = s.length;
  const pair: number[] = new Array(n).fill(0); // index of the matching parenthesis
  const stack: number[] = [];
  for (let i = 0; i < n; i++) {
    if (s[i] === "(") stack.push(i);
    else if (s[i] === ")") {
      const j = stack.pop()!;
      pair[i] = j;
      pair[j] = i;
    }
  }
  const out: string[] = [];
  for (let i = 0, step = 1; i < n; i += step) {
    if (s[i] === "(" || s[i] === ")") {
      i = pair[i]; // jump to the partner and turn around
      step = -step;
    } else out.push(s[i]);
  }
  return out.join("");
}
