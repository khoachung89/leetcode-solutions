export function generateParenthesis(n: number): string[] {
  const result: string[] = [];
  const path: string[] = [];
  const backtrack = (opened: number, closed: number): void => {
    if (path.length === 2 * n) {
      result.push(path.join(""));
      return;
    }
    if (opened < n) {
      // still have "(" to place
      path.push("(");
      backtrack(opened + 1, closed);
      path.pop();
    }
    if (closed < opened) {
      // a ")" must match an earlier "("
      path.push(")");
      backtrack(opened, closed + 1);
      path.pop();
    }
  };
  backtrack(0, 0);
  return result;
}
