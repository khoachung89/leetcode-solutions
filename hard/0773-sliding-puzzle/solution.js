/**
 * @param {number[][]} board
 * @return {number}
 */
var slidingPuzzle = function (board) {
  // The 2x3 board flattened to a 6-char string; index -> indices the blank can swap with.
  const moves = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]];
  const start = board.flat().join("");
  const target = "123450";
  const dist = new Map([[start, 0]]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head];
    if (state === target) return dist.get(state);
    const z = state.indexOf("0");
    for (const nb of moves[z]) {
      const chars = state.split("");
      [chars[z], chars[nb]] = [chars[nb], chars[z]];
      const next = chars.join("");
      if (!dist.has(next)) {
        dist.set(next, dist.get(state) + 1);
        queue.push(next);
      }
    }
  }
  return -1;
};

module.exports = { slidingPuzzle };
