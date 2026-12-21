/**
 * @param {string[]} words
 * @return {string[][]}
 */
var wordSquares = function (words) {
  // enumerating in sorted order yields sorted output
  const w = [...words].sort((x, y) => (x < y ? -1 : x > y ? 1 : 0));
  const n = w.length;
  const result = [];
  for (let a = 0; a < n; a++) {
    const top = w[a];
    for (let b = 0; b < n; b++) {
      if (b === a || w[b][0] !== top[0]) continue;
      const left = w[b];
      for (let c = 0; c < n; c++) {
        if (c === a || c === b || w[c][0] !== top[3]) continue;
        const right = w[c];
        for (let d = 0; d < n; d++) {
          if (d === a || d === b || d === c) continue;
          const bottom = w[d];
          if (bottom[0] === left[3] && bottom[3] === right[3]) result.push([top, left, right, bottom]);
        }
      }
    }
  }
  return result;
};

module.exports = { wordSquares };
