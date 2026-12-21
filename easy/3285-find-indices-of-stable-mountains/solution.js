/**
 * @param {number[]} height
 * @param {number} threshold
 * @return {number[]}
 */
var stableMountains = function (height, threshold) {
  // mountain i is stable when the one just before it is above the threshold
  const result = [];
  for (let i = 1; i < height.length; i++) {
    if (height[i - 1] > threshold) result.push(i);
  }
  return result;
};

module.exports = { stableMountains };
