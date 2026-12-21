/**
 * @param {number} eventTime
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @return {number}
 */
var maxFreeTime = function (eventTime, startTime, endTime) {
  const n = startTime.length;
  const gaps = new Array(n + 1);
  gaps[0] = startTime[0];
  for (let i = 1; i < n; i++) gaps[i] = startTime[i] - endTime[i - 1];
  gaps[n] = eventTime - endTime[n - 1];
  const pre = new Array(n + 1); // pre[j] = max(gaps[0..j])
  const suf = new Array(n + 2).fill(0); // suf[j] = max(gaps[j..n])
  pre[0] = gaps[0];
  for (let j = 1; j <= n; j++) pre[j] = Math.max(pre[j - 1], gaps[j]);
  for (let j = n; j >= 0; j--) suf[j] = Math.max(suf[j + 1], gaps[j]);
  let best = 0;
  for (let i = 0; i < n; i++) {
    const d = endTime[i] - startTime[i];
    const merged = gaps[i] + gaps[i + 1];
    const fitsElsewhere = (i >= 1 && pre[i - 1] >= d) || suf[i + 2] >= d;
    best = Math.max(best, fitsElsewhere ? merged + d : merged);
  }
  return best;
};

module.exports = { maxFreeTime };
