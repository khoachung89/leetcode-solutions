/**
 * @param {number[]} balance
 * @return {number}
 */
var minMoves = function (balance) {
  const n = balance.length;
  let sum = 0;
  let neg = -1;
  for (let i = 0; i < n; i++) {
    sum += balance[i];
    if (balance[i] < 0) neg = i;
  }
  if (sum < 0) return -1;
  if (neg < 0) return 0;
  let need = -balance[neg];
  let moves = 0;
  for (let d = 1; need > 0; d++) {
    const left = (((neg - d) % n) + n) % n;
    const right = (neg + d) % n;
    const avail = balance[right] + (left !== right ? balance[left] : 0);
    const take = Math.min(need, avail);
    moves += take * d; // each unit travels d steps
    need -= take;
  }
  return moves;
};

module.exports = { minMoves };
