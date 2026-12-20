export function checkString(s: string): boolean {
  // Valid exactly when no 'a' comes right after a 'b'.
  return !s.includes("ba");
}
