/**
 * @param {string} board
 * @param {string} hand
 * @return {number}
 */
var findMinStep = function (board, hand) {
  const sortedHand = hand.split("").sort().join("");
  const seen = new Set([board + "#" + sortedHand]);
  let queue = [[board, sortedHand]];
  for (let steps = 0; queue.length > 0; steps++) {
    const next = [];
    for (const [cur, h] of queue) {
      for (let i = 0; i <= cur.length; i++) {
        for (let j = 0; j < h.length; j++) {
          const ball = h[j];
          if (j > 0 && h[j - 1] === ball) continue; // same colour already tried at this spot
          if (i > 0 && cur[i - 1] === ball) continue; // same as inserting before that ball
          let useful = i < cur.length && cur[i] === ball; // grows a run
          if (i > 0 && i < cur.length && cur[i - 1] === cur[i] && cur[i] !== ball) useful = true; // splits a pair
          if (!useful) continue;
          const nb = clean(cur.slice(0, i) + ball + cur.slice(i));
          const rest = h.slice(0, j) + h.slice(j + 1);
          if (nb.length === 0) return steps + 1;
          const key = nb + "#" + rest;
          if (!seen.has(key)) {
            seen.add(key);
            next.push([nb, rest]);
          }
        }
      }
    }
    queue = next;
  }
  return -1;
};

// Remove runs of three or more, including chain reactions.
function clean(s) {
  const stack = []; // [colour, count]
  for (const c of s) {
    while (stack.length && stack[stack.length - 1][0] !== c && stack[stack.length - 1][1] >= 3) stack.pop();
    if (stack.length && stack[stack.length - 1][0] === c) stack[stack.length - 1][1]++;
    else stack.push([c, 1]);
  }
  if (stack.length && stack[stack.length - 1][1] >= 3) stack.pop();
  return stack.map(([c, k]) => c.repeat(k)).join("");
}

module.exports = { findMinStep };
