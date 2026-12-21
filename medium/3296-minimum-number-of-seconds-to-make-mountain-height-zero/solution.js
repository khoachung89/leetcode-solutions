/**
 * @param {number} mountainHeight
 * @param {number[]} workerTimes
 * @return {number}
 */
var minNumberOfSeconds = function (mountainHeight, workerTimes) {
  // largest x with x(x+1)/2 <= c (c <= H(H+1)/2 here, so x <= H)
  const maxSteps = (c) => {
    let x = Math.floor((Math.sqrt(8 * c + 1) - 1) / 2);
    while (x > 0 && (x * (x + 1)) / 2 > c) x--;
    while (((x + 1) * (x + 2)) / 2 <= c) x++;
    return x;
  };
  const heightDone = (limit) => {
    let total = 0;
    for (const t of workerTimes) {
      total += maxSteps(Math.floor(limit / t));
      if (total >= mountainHeight) break;
    }
    return total;
  };

  let lo = 1;
  let hi = Math.min(...workerTimes) * ((mountainHeight * (mountainHeight + 1)) / 2);
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2); // lo + hi could pass 2^53
    if (heightDone(mid) >= mountainHeight) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minNumberOfSeconds };
