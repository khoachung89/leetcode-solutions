/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function (hamsters) {
  const s = hamsters.split("");
  const n = s.length;
  let buckets = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] !== "H") continue;
    if (i > 0 && s[i - 1] === "B") continue; // already fed by a bucket on its left
    if (i + 1 < n && s[i + 1] === ".") {
      s[i + 1] = "B"; // the right side may also feed the next hamster
      buckets++;
    } else if (i > 0 && s[i - 1] === ".") {
      s[i - 1] = "B";
      buckets++;
    } else {
      return -1;
    }
  }
  return buckets;
};

module.exports = { minimumBuckets };
