export function chalkReplacer(chalk: number[], k: number): number {
  let total = 0;
  for (const c of chalk) total += c;
  k %= total; // whole rounds change nothing
  for (let i = 0; i < chalk.length; i++) {
    if (k < chalk[i]) return i;
    k -= chalk[i];
  }
  return 0; // unreachable: k < total
}
