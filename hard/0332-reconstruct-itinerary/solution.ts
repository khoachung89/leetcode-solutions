export function findItinerary(tickets: string[][]): string[] {
  const graph = new Map<string, string[]>();
  // Sort descending so pop() from the end yields the smallest destination first.
  const sorted = [...tickets].sort((a, b) =>
    a[0] !== b[0] ? (a[0] < b[0] ? 1 : -1) : a[1] < b[1] ? 1 : a[1] > b[1] ? -1 : 0
  );
  for (const [src, dst] of sorted) {
    if (!graph.has(src)) graph.set(src, []);
    graph.get(src)!.push(dst);
  }
  const route: string[] = [];
  const stack: string[] = ["JFK"];
  while (stack.length) {
    // Hierholzer's algorithm, iterative
    const top = stack[stack.length - 1];
    const out = graph.get(top);
    if (out && out.length) stack.push(out.pop()!);
    else route.push(stack.pop()!); // dead end: airport is finished
  }
  return route.reverse();
}
