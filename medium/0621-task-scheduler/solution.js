/**
 * @param {character[]} tasks
 * @param {number} n
 * @return {number}
 */
var leastInterval = function (tasks, n) {
  const counts = new Array(26).fill(0);
  for (const t of tasks) counts[t.charCodeAt(0) - 65]++;
  const top = Math.max(...counts);
  const numTop = counts.filter((c) => c === top).length;
  // (top - 1) full frames of length n + 1, then a last row holding the most frequent tasks.
  const frames = (top - 1) * (n + 1) + numTop;
  return Math.max(frames, tasks.length);
};

module.exports = { leastInterval };
