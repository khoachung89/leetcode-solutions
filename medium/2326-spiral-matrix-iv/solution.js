const { ListNode } = require("../../tools/js/structures");

/**
 * @param {number} m
 * @param {number} n
 * @param {ListNode} head
 * @return {number[][]}
 */
var spiralMatrix = function (m, n, head) {
  const grid = Array.from({ length: m }, () => new Array(n).fill(-1));
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // right, down, left, up
  let r = 0, c = 0, d = 0;
  for (let node = head; node; node = node.next) {
    grid[r][c] = node.val;
    let nr = r + dirs[d][0], nc = c + dirs[d][1];
    if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] !== -1) {
      d = (d + 1) % 4; // wall or filled cell ahead: turn clockwise
      nr = r + dirs[d][0];
      nc = c + dirs[d][1];
    }
    r = nr;
    c = nc;
  }
  return grid;
};

module.exports = { spiralMatrix };
