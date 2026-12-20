/**
 * @param {string[]} deadends
 * @param {string} target
 * @return {number}
 */
var openLock = function (deadends, target) {
  const seen = new Set(deadends);
  if (seen.has("0000")) return -1;
  seen.add("0000");
  let queue = ["0000"];
  let steps = 0;
  while (queue.length) {
    const next = [];
    for (const cur of queue) {
      if (cur === target) return steps;
      for (let i = 0; i < 4; i++) {
        const d = cur.charCodeAt(i) - 48;
        for (const nd of [(d + 1) % 10, (d + 9) % 10]) {
          const nxt = cur.slice(0, i) + nd + cur.slice(i + 1);
          if (!seen.has(nxt)) {
            seen.add(nxt);
            next.push(nxt);
          }
        }
      }
    }
    queue = next;
    steps++;
  }
  return -1;
};

module.exports = { openLock };
