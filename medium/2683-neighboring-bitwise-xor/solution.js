/**
 * @param {number[]} derived
 * @return {boolean}
 */
var doesValidArrayExist = function (derived) {
  // Every original bit appears in exactly two derived values,
  // so the XOR of all derived values must be 0.
  let x = 0;
  for (const d of derived) x ^= d;
  return x === 0;
};

module.exports = { doesValidArrayExist };
