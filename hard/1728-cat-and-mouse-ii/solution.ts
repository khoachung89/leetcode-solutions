export function canMouseWin(grid: string[], catJump: number, mouseJump: number): boolean {
  const rows = grid.length;
  const cols = grid[0].length;
  const total = rows * cols;
  const DIRS: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let mouse = 0, cat = 0, food = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = grid[r][c];
      if (ch === "M") mouse = r * cols + c;
      else if (ch === "C") cat = r * cols + c;
      else if (ch === "F") food = r * cols + c;
    }
  }

  const movesFrom = (pos: number, jump: number): number[] => {
    const r = Math.floor(pos / cols), c = pos % cols;
    const out = [pos]; // staying put is allowed
    for (const [dr, dc] of DIRS) {
      for (let step = 1; step <= jump; step++) {
        const nr = r + dr * step, nc = c + dc * step;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] === "#") break;
        out.push(nr * cols + nc);
      }
    }
    return out;
  };

  const openCells: number[] = [];
  for (let p = 0; p < total; p++) {
    if (grid[Math.floor(p / cols)][p % cols] !== "#") openCells.push(p);
  }
  const mouseMoves: number[][] = new Array(total);
  const catMoves: number[][] = new Array(total);
  for (const p of openCells) {
    mouseMoves[p] = movesFrom(p, mouseJump);
    catMoves[p] = movesFrom(p, catJump);
  }

  const MOUSE_WIN = 1, CAT_WIN = 2;
  // state index: (m * total + c) * 2 + t, t = 0 mouse to move, t = 1 cat to move
  const id = (m: number, c: number, t: number): number => (m * total + c) * 2 + t;
  const result = new Uint8Array(total * total * 2);
  const degree = new Int32Array(total * total * 2);
  for (const m of openCells) {
    for (const c of openCells) {
      degree[id(m, c, 0)] = mouseMoves[m].length;
      degree[id(m, c, 1)] = catMoves[c].length;
    }
  }

  const queue: number[] = [];
  for (const m of openCells) {
    for (const c of openCells) {
      let winner: number;
      if (m === c || c === food) winner = CAT_WIN;
      else if (m === food) winner = MOUSE_WIN;
      else continue;
      for (let t = 0; t < 2; t++) {
        result[id(m, c, t)] = winner;
        queue.push(id(m, c, t));
      }
    }
  }

  for (let head = 0; head < queue.length; head++) {
    const s = queue[head];
    const t = s & 1;
    const mc = s >> 1;
    const m = Math.floor(mc / total), c = mc % total;
    const win = result[s];
    if (t === 0) {
      // previous move was the cat's, from a cell pc that can reach c
      for (const pc of catMoves[c]) {
        const ps = id(m, pc, 1);
        if (result[ps] !== 0) continue;
        if (win === CAT_WIN) {
          result[ps] = CAT_WIN;
          queue.push(ps);
        } else if (--degree[ps] === 0) {
          result[ps] = MOUSE_WIN;
          queue.push(ps);
        }
      }
    } else {
      for (const pm of mouseMoves[m]) {
        const ps = id(pm, c, 0);
        if (result[ps] !== 0) continue;
        if (win === MOUSE_WIN) {
          result[ps] = MOUSE_WIN;
          queue.push(ps);
        } else if (--degree[ps] === 0) {
          result[ps] = CAT_WIN;
          queue.push(ps);
        }
      }
    }
  }

  return result[id(mouse, cat, 0)] === MOUSE_WIN;
}
