/**
 * @param {number[]} apple
 * @param {number[]} capacity
 * @return {number}
 */
var minimumBoxes = function (apple, capacity) {
  let need = apple.reduce((a, b) => a + b, 0);
  const sorted = [...capacity].sort((a, b) => b - a); // biggest boxes first
  let boxes = 0;
  for (const c of sorted) {
    need -= c;
    boxes++;
    if (need <= 0) break;
  }
  return boxes;
};

module.exports = { minimumBoxes };
