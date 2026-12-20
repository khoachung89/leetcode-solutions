/**
 * @param {number} area
 * @return {number[]}
 */
var constructRectangle = function (area) {
  let w = Math.floor(Math.sqrt(area)); // widest width that is not larger than the length
  while (area % w !== 0) w--;
  return [area / w, w];
};

module.exports = { constructRectangle };
