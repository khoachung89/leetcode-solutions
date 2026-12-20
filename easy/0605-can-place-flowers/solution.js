/**
 * @param {number[]} flowerbed
 * @param {number} n
 * @return {boolean}
 */
var canPlaceFlowers = function (flowerbed, n) {
  const m = flowerbed.length;
  let prevPlanted = false; // whether the plot just before i holds a flower (after our plantings)
  for (let i = 0; i < m && n > 0; i++) {
    if (flowerbed[i] === 1) {
      prevPlanted = true;
    } else {
      const nextEmpty = i + 1 === m || flowerbed[i + 1] === 0;
      if (!prevPlanted && nextEmpty) {
        n--; // plant here greedily
        prevPlanted = true;
      } else {
        prevPlanted = false;
      }
    }
  }
  return n <= 0;
};

module.exports = { canPlaceFlowers };
