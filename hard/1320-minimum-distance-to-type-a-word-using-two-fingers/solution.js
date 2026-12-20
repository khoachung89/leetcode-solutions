/**
 * @param {string} word
 * @return {number}
 */
var minimumDistance = function (word) {
  const FREE = 26; // the second finger has not been placed yet
  const dist = (a, b) =>
    a === FREE ? 0 : Math.abs(Math.floor(a / 6) - Math.floor(b / 6)) + Math.abs((a % 6) - (b % 6));
  // dp[o] = least cost so far with one finger on the last typed letter
  // and the other finger on o (or FREE).
  let dp = new Array(27).fill(Infinity);
  dp[FREE] = 0;
  for (let i = 1; i < word.length; i++) {
    const prev = word.charCodeAt(i - 1) - 65, cur = word.charCodeAt(i) - 65;
    const nxt = new Array(27).fill(Infinity);
    for (let o = 0; o < 27; o++) {
      if (dp[o] === Infinity) continue;
      // The finger on prev types cur; the other one stays on o.
      nxt[o] = Math.min(nxt[o], dp[o] + dist(prev, cur));
      // The other finger types cur; the finger on prev stays there.
      nxt[prev] = Math.min(nxt[prev], dp[o] + dist(o, cur));
    }
    dp = nxt;
  }
  return Math.min(...dp);
};

module.exports = { minimumDistance };
