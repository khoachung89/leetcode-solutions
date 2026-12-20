export function displayTable(orders: string[][]): string[][] {
  const foods = new Set<string>();
  const counts = new Map<number, Map<string, number>>(); // table -> (food -> count)
  for (const [, table, food] of orders) {
    foods.add(food);
    const t = Number(table);
    if (!counts.has(t)) counts.set(t, new Map());
    const row = counts.get(t)!;
    row.set(food, (row.get(food) ?? 0) + 1);
  }
  const header = [...foods].sort(); // default sort compares character codes
  const result: string[][] = [["Table", ...header]];
  const tables = [...counts.keys()].sort((a, b) => a - b);
  for (const t of tables) {
    const row = counts.get(t)!;
    result.push([String(t), ...header.map((f) => String(row.get(f) ?? 0))]);
  }
  return result;
}
