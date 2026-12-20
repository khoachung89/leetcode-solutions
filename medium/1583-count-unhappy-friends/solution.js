/**
 * @param {number} n
 * @param {number[][]} preferences
 * @param {number[][]} pairs
 * @return {number}
 */
var unhappyFriends = function (n, preferences, pairs) {
  // rank[x][y]: position of y in x's preference list (lower = preferred)
  const rank = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let x = 0; x < n; x++) {
    preferences[x].forEach((y, pos) => (rank[x][y] = pos));
  }
  const partner = new Array(n).fill(0);
  for (const [a, b] of pairs) {
    partner[a] = b;
    partner[b] = a;
  }

  let unhappy = 0;
  for (let x = 0; x < n; x++) {
    const limit = rank[x][partner[x]];
    // Only friends x likes more than its partner can make x unhappy.
    for (let k = 0; k < limit; k++) {
      const u = preferences[x][k];
      if (rank[u][x] < rank[u][partner[u]]) {
        unhappy++;
        break;
      }
    }
  }
  return unhappy;
};

module.exports = { unhappyFriends };
