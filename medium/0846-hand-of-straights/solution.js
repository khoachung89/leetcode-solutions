/**
 * @param {number[]} hand
 * @param {number} groupSize
 * @return {boolean}
 */
var isNStraightHand = function (hand, groupSize) {
  if (hand.length % groupSize !== 0) return false;
  const count = new Map();
  for (const card of hand) count.set(card, (count.get(card) || 0) + 1);
  const keys = [...count.keys()].sort((a, b) => a - b);
  for (const start of keys) {
    const need = count.get(start);
    if (need === 0) continue;
    // the smallest card left must start `need` groups start, start+1, ..., start+groupSize-1
    for (let v = start; v < start + groupSize; v++) {
      const have = count.get(v) || 0;
      if (have < need) return false;
      count.set(v, have - need);
    }
  }
  return true;
};

module.exports = { isNStraightHand };
