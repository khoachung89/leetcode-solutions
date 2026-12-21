/**
 * @param {string[]} arr
 * @return {string[]}
 */
var shortestSubstrings = function (arr) {
  // how many strings of arr contain each substring (each string counted once)
  const owners = new Map();
  for (const w of arr) {
    const seen = new Set();
    for (let i = 0; i < w.length; i++)
      for (let j = i + 1; j <= w.length; j++) seen.add(w.slice(i, j));
    for (const s of seen) owners.set(s, (owners.get(s) || 0) + 1);
  }
  const result = [];
  for (const w of arr) {
    let best = "";
    for (let len = 1; len <= w.length && best === ""; len++) {
      for (let i = 0; i + len <= w.length; i++) {
        const sub = w.slice(i, i + len);
        if (owners.get(sub) === 1 && (best === "" || sub < best)) best = sub;
      }
    }
    result.push(best);
  }
  return result;
};

module.exports = { shortestSubstrings };
