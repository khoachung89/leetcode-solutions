/**
 * @param {number[]} landStartTime
 * @param {number[]} landDuration
 * @param {number[]} waterStartTime
 * @param {number[]} waterDuration
 * @return {number}
 */
var earliestFinishTime = function (landStartTime, landDuration, waterStartTime, waterDuration) {
  // finish one kind first (earliest finish), then the best ride of the other kind
  const best = (fs, fd, ss, sd) => {
    let done = Infinity;
    for (let i = 0; i < fs.length; i++) done = Math.min(done, fs[i] + fd[i]);
    let res = Infinity;
    for (let j = 0; j < ss.length; j++) res = Math.min(res, Math.max(done, ss[j]) + sd[j]);
    return res;
  };
  return Math.min(
    best(landStartTime, landDuration, waterStartTime, waterDuration),
    best(waterStartTime, waterDuration, landStartTime, landDuration)
  );
};

module.exports = { earliestFinishTime };
