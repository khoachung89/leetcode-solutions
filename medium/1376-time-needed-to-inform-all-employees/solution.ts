export function numOfMinutes(n: number, headID: number, manager: number[], informTime: number[]): number {
  const children: number[][] = Array.from({ length: n }, () => []);
  for (let emp = 0; emp < n; emp++) {
    if (manager[emp] !== -1) children[manager[emp]].push(emp);
  }
  // Iterative DFS carrying the moment each employee hears the news.
  let best = 0;
  const stack: Array<[number, number]> = [[headID, 0]];
  while (stack.length) {
    const [emp, time] = stack.pop()!;
    best = Math.max(best, time);
    for (const child of children[emp]) stack.push([child, time + informTime[emp]]);
  }
  return best;
}
