/**
 * @param {number[]} arr
 * @return {number}
 */
var longestMountain = function (arr) {
  const n = arr.length;
  let best = 0;
  let base = 0; // possible left foot of a mountain
  while (base < n) {
    let end = base;
    // climb strictly up
    if (end + 1 < n && arr[end] < arr[end + 1]) {
      while (end + 1 < n && arr[end] < arr[end + 1]) end++;
      // then strictly down, needs at least one step
      if (end + 1 < n && arr[end] > arr[end + 1]) {
        while (end + 1 < n && arr[end] > arr[end + 1]) end++;
        best = Math.max(best, end - base + 1);
      }
    }
    // the right foot can be the next left foot; a flat step moves past it
    base = Math.max(end, base + 1);
  }
  return best;
};

module.exports = { longestMountain };
