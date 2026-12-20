/**
 * @param {number} n
 * @param {number[][]} requests
 * @return {number}
 */
var maximumRequests = function (n, requests) {
  const m = requests.length;
  const balance = new Array(n).fill(0); // net change of employees per building
  let best = 0;

  const dfs = (i, taken) => {
    if (taken + (m - i) <= best) return; // even taking every remaining request cannot beat best
    if (i === m) {
      if (balance.every((b) => b === 0)) best = taken;
      return;
    }
    const [from, to] = requests[i];
    balance[from]--;
    balance[to]++;
    dfs(i + 1, taken + 1); // take request i
    balance[from]++;
    balance[to]--;
    dfs(i + 1, taken); // skip request i
  };

  dfs(0, 0);
  return best;
};

module.exports = { maximumRequests };
