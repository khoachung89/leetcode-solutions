export function parseBoolExpr(expression: string): boolean {
  const stack: string[] = [];
  for (const ch of expression) {
    if (ch === ",") continue;
    if (ch !== ")") {
      stack.push(ch); // operator, '(' or a value 't' / 'f'
      continue;
    }
    // close a group: collect its values back to '('
    let hasTrue = false;
    let hasFalse = false;
    while (stack[stack.length - 1] !== "(") {
      if (stack.pop() === "t") hasTrue = true;
      else hasFalse = true;
    }
    stack.pop(); // the '('
    const op = stack.pop();
    let value: boolean;
    if (op === "!") value = hasFalse; // the single operand was 'f'
    else if (op === "&") value = !hasFalse;
    else value = hasTrue; // '|'
    stack.push(value ? "t" : "f");
  }
  return stack[stack.length - 1] === "t";
}
