/**
 * @param {number[][]} image
 * @return {number[][]}
 */
var flipAndInvertImage = function (image) {
  for (const row of image) {
    let lo = 0;
    let hi = row.length - 1;
    while (lo <= hi) {
      // Swap the mirrored pair and invert both (the middle cell is inverted once).
      const tmp = row[lo];
      row[lo] = row[hi] ^ 1;
      row[hi] = tmp ^ 1;
      lo++;
      hi--;
    }
  }
  return image;
};

module.exports = { flipAndInvertImage };
