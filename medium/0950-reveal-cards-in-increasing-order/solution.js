/**
 * @param {number[]} deck
 * @return {number[]}
 */
var deckRevealedIncreasing = function (deck) {
  const n = deck.length;
  // Simulate the reveal process on positions 0..n-1 to learn the order
  // in which positions get revealed; give them the cards in sorted order.
  // A plain array with a head index works as a queue: at most 2n pushes.
  const queue = Array.from({ length: n }, (_, i) => i);
  let head = 0;
  const result = new Array(n).fill(0);
  for (const card of [...deck].sort((a, b) => a - b)) {
    result[queue[head++]] = card; // this position is revealed next
    if (head < queue.length) queue.push(queue[head++]); // the next top goes to the bottom
  }
  return result;
};

module.exports = { deckRevealedIncreasing };
