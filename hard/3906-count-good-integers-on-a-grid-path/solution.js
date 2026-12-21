/**
 * @param {number} l
 * @param {number} r
 * @param {string} directions
 * @return {number}
 */
var countGoodIntegersOnPath = function (l, r, directions) {
  // Cells of the 4 x 4 grid (row-major index) visited by the path.
  const onPath = new Array(16).fill(false);
  onPath[0] = true;
  let row = 0;
  let col = 0;
  for (const ch of directions) {
    if (ch === "D") row++;
    else col++;
    onPath[row * 4 + col] = true;
  }

  // How many x in [0, limit] are good (limit >= 0). Counts stay below 2^53.
  const countUpTo = (limit) => {
    const digits = String(limit).padStart(16, "0").split("").map(Number);
    let free = new Array(10).fill(0); // prefixes already below limit, by last path digit
    let tightLast = 0;
    let tightOk = true;
    for (let pos = 0; pos < 16; pos++) {
      const next = new Array(10).fill(0);
      for (let last = 0; last < 10; last++) {
        const cnt = free[last];
        if (cnt === 0) continue;
        if (onPath[pos]) {
          for (let d = last; d < 10; d++) next[d] += cnt;
        } else {
          next[last] += 10 * cnt;
        }
      }
      if (tightOk) {
        for (let d = 0; d < digits[pos]; d++) {
          if (!onPath[pos]) next[tightLast] += 1;
          else if (d >= tightLast) next[d] += 1;
        }
        if (onPath[pos]) {
          if (digits[pos] >= tightLast) tightLast = digits[pos];
          else tightOk = false;
        }
      }
      free = next;
    }
    return free.reduce((a, b) => a + b, 0) + (tightOk ? 1 : 0);
  };

  return countUpTo(r) - countUpTo(l - 1);
};

module.exports = { countGoodIntegersOnPath };
