/**
 * @param {number} power
 * @param {number[]} damage
 * @param {number[]} health
 * @return {number}
 */
var minDamage = function (power, damage, health) {
  const n = damage.length;
  // seconds needed to kill each enemy
  const times = health.map((h) => Math.ceil(h / power));
  const order = Array.from({ length: n }, (_, i) => i);
  // exchange argument: a goes before b when damage[a] * times[b] > damage[b] * times[a]
  order.sort((a, b) => damage[b] * times[a] - damage[a] * times[b]);
  let total = 0;
  let elapsed = 0;
  for (const i of order) {
    elapsed += times[i];
    total += damage[i] * elapsed; // enemy i keeps hitting until it dies
  }
  return total;
};

module.exports = { minDamage };
