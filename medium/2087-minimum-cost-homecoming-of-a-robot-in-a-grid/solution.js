/**
 * @param {number[]} startPos
 * @param {number[]} homePos
 * @param {number[]} rowCosts
 * @param {number[]} colCosts
 * @return {number}
 */
var minCost = function (startPos, homePos, rowCosts, colCosts) {
  const [r0, c0] = startPos, [r1, c1] = homePos;
  let cost = 0;
  // Every path must enter each row strictly after r0 up to r1 (same for columns),
  // and the straight path enters each exactly once.
  for (let r = r0; r !== r1; ) {
    r += r1 > r0 ? 1 : -1;
    cost += rowCosts[r];
  }
  for (let c = c0; c !== c1; ) {
    c += c1 > c0 ? 1 : -1;
    cost += colCosts[c];
  }
  return cost;
};

module.exports = { minCost };
