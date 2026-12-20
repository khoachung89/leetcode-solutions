export function reorderLogFiles(logs: string[]): string[] {
  const cmp = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0); // plain code-unit order
  const letters: [string, string, string][] = [];
  const digits: string[] = [];
  for (const log of logs) {
    const sp = log.indexOf(" ");
    const ident = log.slice(0, sp);
    const rest = log.slice(sp + 1);
    if (rest[0] >= "0" && rest[0] <= "9") digits.push(log); // digit-logs keep their original order
    else letters.push([rest, ident, log]);
  }
  letters.sort((x, y) => cmp(x[0], y[0]) || cmp(x[1], y[1])); // by content, then by identifier
  return letters.map((t) => t[2]).concat(digits);
}
