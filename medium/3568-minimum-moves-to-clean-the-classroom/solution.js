/**
 * @param {string[]} classroom
 * @param {number} energy
 * @return {number}
 */
var minMoves = function (classroom, energy) {
  const m = classroom.length, n = classroom[0].length;
  const litterId = new Int32Array(m * n).fill(-1);
  let count = 0, start = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const ch = classroom[r][c];
      if (ch === "L") litterId[r * n + c] = count++;
      else if (ch === "S") start = r * n + c;
    }
  }
  const full = (1 << count) - 1;
  if (full === 0) return 0;
  const size = 1 << count;
  // best[cell * size + mask] = most energy seen in that state so far
  const best = new Int16Array(m * n * size).fill(-1);
  best[start * size] = energy;
  let queue = [[start, 0, energy]];
  const dr = [1, -1, 0, 0], dc = [0, 0, 1, -1];
  let steps = 0;
  while (queue.length) {
    steps++;
    const next = [];
    for (const [cell, mask, e] of queue) {
      if (e === 0) continue; // out of energy away from a reset cell
      const r = Math.floor(cell / n), c = cell % n;
      for (let d = 0; d < 4; d++) {
        const nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
        const ch = classroom[nr][nc];
        if (ch === "X") continue;
        const ncell = nr * n + nc;
        const ne = ch === "R" ? energy : e - 1;
        let nmask = mask;
        if (ch === "L") {
          nmask |= 1 << litterId[ncell];
          if (nmask === full) return steps;
        }
        const key = ncell * size + nmask;
        if (ne > best[key]) {
          best[key] = ne;
          next.push([ncell, nmask, ne]);
        }
      }
    }
    queue = next;
  }
  return -1;
};

module.exports = { minMoves };
