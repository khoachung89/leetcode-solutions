/**
 * @param {number[][]} mat
 * @return {number}
 */
var minFlips = function (mat) {
  const m = mat.length;
  const n = mat[0].length;
  // Encode the matrix as a bitmask: cell (r, c) is bit r * n + c.
  let start = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c]) start |= 1 << (r * n + c);
    }
  }

  // Flipping cell (r, c) XORs the state with a fixed mask: the cell and its neighbours.
  const masks = [];
  const dirs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      let mask = 0;
      for (const [dr, dc] of dirs) {
        const rr = r + dr;
        const cc = c + dc;
        if (rr >= 0 && rr < m && cc >= 0 && cc < n) mask |= 1 << (rr * n + cc);
      }
      masks.push(mask);
    }
  }

  // BFS over the 2^(m*n) states; the first time we reach 0 is the fewest flips.
  const dist = new Array(1 << (m * n)).fill(-1);
  dist[start] = 0;
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head];
    if (state === 0) return dist[state];
    for (const mask of masks) {
      const nxt = state ^ mask;
      if (dist[nxt] === -1) {
        dist[nxt] = dist[state] + 1;
        queue.push(nxt);
      }
    }
  }
  return -1;
};

module.exports = { minFlips };
