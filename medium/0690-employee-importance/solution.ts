import { Employee } from "../../tools/ts/structures";

export function getImportance(employees: Employee[], id: number): number {
  const byId = new Map<number, Employee>(employees.map((e) => [e.id, e]));
  let total = 0;
  const stack: number[] = [id]; // iterative DFS over the subordinate tree
  while (stack.length) {
    const e = byId.get(stack.pop()!)!;
    total += e.importance;
    for (const s of e.subordinates) stack.push(s);
  }
  return total;
}
