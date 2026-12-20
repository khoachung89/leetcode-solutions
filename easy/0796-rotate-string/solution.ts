export function rotateString(s: string, goal: string): boolean {
  // every rotation of s is a substring of s + s
  return s.length === goal.length && (s + s).includes(goal);
}
