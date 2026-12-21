/**
 * @param {number[][]} squares
 * @return {number}
 */
var separateSquares = function (squares) {
  const events = []; // [y, change in the total width of squares the line crosses]
  let total = 0;
  for (const [, y, l] of squares) {
    events.push([y, l], [y + l, -l]);
    total += l * l;
  }
  events.sort((a, b) => a[0] - b[0]);
  let area = 0, width = 0, prev = events[0][0];
  for (const [y, dw] of events) {
    const gained = width * (y - prev);
    if (width > 0 && 2 * (area + gained) >= total) return prev + (total - 2 * area) / (2 * width);
    area += gained;
    width += dw;
    prev = y;
  }
  return prev;
};

module.exports = { separateSquares };
