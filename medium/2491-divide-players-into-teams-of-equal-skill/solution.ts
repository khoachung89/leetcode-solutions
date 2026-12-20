export function dividePlayers(skill: number[]): number {
  const s = [...skill].sort((a, b) => a - b);
  const n = s.length;
  const target = s[0] + s[n - 1];
  let chemistry = 0;
  for (let i = 0; i < n / 2; i++) {
    const a = s[i], b = s[n - 1 - i];
    if (a + b !== target) return -1;
    chemistry += a * b;
  }
  return chemistry;
}
