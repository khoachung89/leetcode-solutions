/**
 * @param {number[][]} clips
 * @param {number} time
 * @return {number}
 */
var videoStitching = function (clips, time) {
  // reach[s] = furthest end of any clip that starts at second s
  const reach = new Array(time).fill(0);
  for (const [s, e] of clips) if (s < time) reach[s] = Math.max(reach[s], e);
  let count = 0;
  let covered = 0; // [0, covered] is covered by the clips chosen so far
  let best = 0; // furthest end among clips starting at or before covered
  for (let t = 0; t < time; t++) {
    best = Math.max(best, reach[t]);
    if (t === covered) {
      // must pick another clip to go past t
      if (best <= t) return -1; // nothing reaches beyond t: a gap
      count++;
      covered = best;
      if (covered >= time) break;
    }
  }
  return count;
};

module.exports = { videoStitching };
