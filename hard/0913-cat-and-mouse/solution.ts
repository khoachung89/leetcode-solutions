export function catMouseGame(graph: number[][]): number {
  const DRAW = 0, MOUSE = 1, CAT = 2;
  const n = graph.length;
  // state (m, c, t) -> index (m * n + c) * 2 + t; t = 0 if the mouse moves next, 1 if the cat does
  const id = (m: number, c: number, t: number): number => (m * n + c) * 2 + t;
  const color = new Array<number>(n * n * 2).fill(DRAW);
  const degree = new Array<number>(n * n * 2).fill(0); // moves not yet known to lose
  for (let m = 0; m < n; m++) {
    for (let c = 0; c < n; c++) {
      degree[id(m, c, 0)] = graph[m].length;
      degree[id(m, c, 1)] = graph[c].length - (graph[c].includes(0) ? 1 : 0); // cat may not enter the hole
    }
  }
  const queue: [number, number, number][] = [];
  for (let c = 1; c < n; c++) {
    for (let t = 0; t < 2; t++) {
      color[id(0, c, t)] = MOUSE; // mouse reached the hole
      queue.push([0, c, t]);
      color[id(c, c, t)] = CAT; // cat caught the mouse
      queue.push([c, c, t]);
    }
  }
  for (let head = 0; head < queue.length; head++) {
    const [m, c, t] = queue[head];
    const result = color[id(m, c, t)];
    // states one move earlier: the other player moved into (m, c, t)
    const parents: [number, number, number][] = [];
    if (t === 0) {
      for (const pc of graph[c]) if (pc !== 0) parents.push([m, pc, 1]);
    } else {
      for (const pm of graph[m]) parents.push([pm, c, 0]);
    }
    for (const [pm, pc, pt] of parents) {
      const p = id(pm, pc, pt);
      if (color[p] !== DRAW) continue;
      if ((pt === 0 && result === MOUSE) || (pt === 1 && result === CAT)) {
        color[p] = result; // the mover can pick this winning move
        queue.push([pm, pc, pt]);
      } else if (--degree[p] === 0) { // every move loses
        color[p] = result;
        queue.push([pm, pc, pt]);
      }
    }
  }
  return color[id(1, 2, 0)];
}
