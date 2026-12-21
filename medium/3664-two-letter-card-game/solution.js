/**
 * @param {string[]} cards
 * @param {character} x
 * @return {number}
 */
var score = function (cards, x) {
  let both = 0; // cards "xx"
  const first = new Array(26).fill(0); // cards "x?" by the other letter
  const second = new Array(26).fill(0); // cards "?x" by the other letter
  for (const c of cards) {
    const a = c[0], b = c[1];
    if (a === x && b === x) both++;
    else if (a === x) first[b.charCodeAt(0) - 97]++;
    else if (b === x) second[a.charCodeAt(0) - 97]++;
  }
  const s1 = first.reduce((p, q) => p + q, 0), m1 = Math.max(...first);
  const s2 = second.reduce((p, q) => p + q, 0), m2 = Math.max(...second);
  // max matching where only cards of different classes pair up
  const pairs = (total, biggest, wild) => {
    const t = total + wild;
    return Math.min(Math.floor(t / 2), t - Math.max(biggest, wild));
  };
  let best = 0;
  for (let w = 0; w <= both; w++) {
    // w of the "xx" cards join the first group, the rest the second
    best = Math.max(best, pairs(s1, m1, w) + pairs(s2, m2, both - w));
  }
  return best;
};

module.exports = { score };
