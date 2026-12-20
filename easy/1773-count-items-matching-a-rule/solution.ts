export function countMatches(items: string[][], ruleKey: string, ruleValue: string): number {
  const col = ({ type: 0, color: 1, name: 2 } as Record<string, number>)[ruleKey];
  let count = 0;
  for (const item of items) if (item[col] === ruleValue) count++;
  return count;
}
