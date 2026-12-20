export function validArrangement(pairs: number[][]): number[][] {
  const adj = new Map<number, number[]>();
  const balance = new Map<number, number>(); // out-degree minus in-degree
  for (const [a, b] of pairs) {
    if (!adj.has(a)) adj.set(a, []);
    adj.get(a)!.push(b);
    balance.set(a, (balance.get(a) ?? 0) + 1);
    balance.set(b, (balance.get(b) ?? 0) - 1);
  }
  // an Euler path starts at the node with one more edge out than in, if there is one
  let start = pairs[0][0];
  for (const [node, d] of balance) {
    if (d === 1) {
      start = node;
      break;
    }
  }
  // Hierholzer: walk unused edges; a node with none left goes to the path (reversed)
  const stack: number[] = [start];
  const path: number[] = [];
  while (stack.length) {
    const u = stack[stack.length - 1];
    const out = adj.get(u);
    if (out && out.length) stack.push(out.pop()!);
    else path.push(stack.pop()!);
  }
  path.reverse();
  const result: number[][] = [];
  for (let i = 0; i + 1 < path.length; i++) result.push([path[i], path[i + 1]]);
  return result;
}
