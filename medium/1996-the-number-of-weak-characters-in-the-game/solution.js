/**
 * @param {number[][]} properties
 * @return {number}
 */
var numberOfWeakCharacters = function (properties) {
  // attack descending; equal attacks by defense ascending, so a character
  // never counts as weak because of someone with the same attack
  properties.sort((x, y) => (x[0] !== y[0] ? y[0] - x[0] : x[1] - y[1]));
  let bestDefense = 0;
  let weak = 0;
  for (const [, defense] of properties) {
    if (defense < bestDefense) weak++;
    else bestDefense = defense;
  }
  return weak;
};

module.exports = { numberOfWeakCharacters };
