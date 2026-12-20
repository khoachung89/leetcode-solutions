/**
 * @param {number[]} cookies
 * @param {number} k
 * @return {number}
 */
var distributeCookies = function (cookies, k) {
  const bags = [...cookies].sort((a, b) => b - a); // big bags first: bad branches die sooner
  const load = new Array(k).fill(0);
  let best = bags.reduce((a, b) => a + b, 0);
  const place = (i) => {
    if (i === bags.length) {
      best = Math.min(best, Math.max(...load));
      return;
    }
    for (let j = 0; j < k; j++) {
      if (load[j] + bags[i] < best) {
        load[j] += bags[i];
        place(i + 1);
        load[j] -= bags[i];
      }
      if (load[j] === 0) break; // all empty children are alike: try only one
    }
  };
  place(0);
  return best;
};

module.exports = { distributeCookies };
