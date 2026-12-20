/**
 * @param {number} numArrows
 * @param {number[]} aliceArrows
 * @return {number[]}
 */
function maximumBobPoints(numArrows, aliceArrows) {
  let bestScore = -1;
  let bestMask = 0;
  // each mask is a set of sections Bob wins; winning section k costs aliceArrows[k] + 1
  for (let mask = 0; mask < 1 << 12; mask++) {
    let cost = 0;
    let score = 0;
    for (let k = 0; k < 12; k++) {
      if ((mask >> k) & 1) {
        cost += aliceArrows[k] + 1;
        score += k;
      }
    }
    if (cost <= numArrows && score > bestScore) {
      bestScore = score;
      bestMask = mask;
    }
  }
  const bob = new Array(12).fill(0);
  let left = numArrows;
  for (let k = 0; k < 12; k++) {
    if ((bestMask >> k) & 1) {
      bob[k] = aliceArrows[k] + 1;
      left -= bob[k];
    }
  }
  bob[0] += left; // spare arrows go anywhere; section 0 scores nothing
  return bob;
}

module.exports = { maximumBobPoints };
