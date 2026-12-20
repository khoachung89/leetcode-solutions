/**
 * @param {number[]} cards
 * @return {number}
 */
var minimumCardPickup = function (cards) {
  const last = new Map(); // card value -> latest index seen
  let best = cards.length + 1;
  for (let i = 0; i < cards.length; i++) {
    const v = cards[i];
    if (last.has(v)) best = Math.min(best, i - last.get(v) + 1);
    last.set(v, i);
  }
  return best <= cards.length ? best : -1;
};

module.exports = { minimumCardPickup };
