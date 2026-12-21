/**
 * @param {number[]} tasks
 * @param {number[]} shifts
 * @return {number[]}
 */
var countTasks = function (tasks, shifts) {
  // Track only `done`, the total work completed since the last restart.
  // Prefix sums tell how many tasks are fully finished for a given `done`.
  const n = tasks.length;
  const prefix = new Array(n);
  let run = 0;
  for (let i = 0; i < n; i++) {
    run += tasks[i];
    prefix[i] = run;
  }
  const total = run;
  // Number of prefix sums <= x (binary search).
  const finished = (x) => {
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (prefix[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let done = 0;
  const ans = [];
  for (const s of shifts) {
    if (done + s >= total) {
      ans.push(0); // everything finished; leftover time is dropped
      done = 0;
    } else {
      done += s;
      ans.push(n - finished(done));
    }
  }
  return ans;
};

module.exports = { countTasks };
