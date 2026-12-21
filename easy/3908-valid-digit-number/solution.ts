export function validDigit(n: number, x: number): boolean {
  const s = String(n);
  const d = String(x);
  return s.includes(d) && s[0] !== d;
}
