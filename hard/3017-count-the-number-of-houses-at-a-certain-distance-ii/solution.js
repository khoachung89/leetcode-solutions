/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number[]}
 */
var countOfPairs = function (n, x, y) {
  if (x > y) [x, y] = [y, x];
  const result = new Array(n).fill(0);
  if (y - x <= 1) {
    // the extra road changes nothing: a plain line of houses
    for (let k = 1; k <= n; k++) result[k - 1] = 2 * (n - k);
    return result;
  }
  const cycle = y - x + 1;
  const arm1 = Math.floor(cycle / 2);
  const arm2 = Math.floor((cycle - 1) / 2);
  const diff = new Array(n + 2).fill(0);
  // one house at every distance a..b
  const add = (a, b) => {
    if (a <= b) {
      diff[a]++;
      diff[b + 1]--;
    }
  };
  for (let i = 1; i <= n; i++) {
    if (i < x) {
      const t = x - i;
      add(1, i - 1);
      add(1, t - 1);
      add(t, t);
      add(t + 1, t + arm1);
      add(t + 1, t + arm2);
      add(t + 2, t + 1 + n - y);
    } else if (i > y) {
      const t = i - y;
      add(1, n - i);
      add(1, t - 1);
      add(t, t);
      add(t + 1, t + arm1);
      add(t + 1, t + arm2);
      add(t + 2, t + x);
    } else {
      add(1, arm1);
      add(1, arm2);
      const dx = Math.min(i - x, y - i + 1);
      const dy = Math.min(y - i, i - x + 1);
      add(dx + 1, dx + x - 1);
      add(dy + 1, dy + n - y);
    }
  }
  let running = 0;
  for (let k = 1; k <= n; k++) {
    running += diff[k];
    result[k - 1] = running;
  }
  return result;
};

module.exports = { countOfPairs };
