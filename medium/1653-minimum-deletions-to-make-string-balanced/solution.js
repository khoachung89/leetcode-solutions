/**
 * @param {string} s
 * @return {number}
 */
var minimumDeletions = function (s) {
  let bSeen = 0; // 'b's seen so far in the prefix
  let best = 0; // fewest deletions that make the prefix balanced
  for (const ch of s) {
    if (ch === "b") bSeen++;
    else best = Math.min(best + 1, bSeen); // delete this 'a', or every 'b' before it
  }
  return best;
};

module.exports = { minimumDeletions };
