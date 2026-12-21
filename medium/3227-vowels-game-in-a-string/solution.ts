export function doesAliceWin(s: string): boolean {
  // with v vowels: v odd -> Alice takes all; v even > 0 -> she leaves exactly one
  return /[aeiou]/.test(s);
}
