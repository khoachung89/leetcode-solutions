/**
 * @param {string[]} words
 * @return {number[][]}
 */
var supersequences = function (words) {
  // Compress the letters that occur into indexes 0..m-1.
  const letters = [...new Set(words.join(""))].sort();
  const idx = new Map(letters.map((c, i) => [c, i]));
  const m = letters.length;
  const out = new Array(m).fill(0); // out[u]: bitmask of letters that must follow u
  for (const w of words) out[idx.get(w[0])] |= 1 << idx.get(w[1]); // "aa" gives a self-loop

  // dag[mask]: the letters in mask can each appear once (the induced graph is acyclic).
  const full = 1 << m;
  const dag = new Uint8Array(full);
  const pop = new Uint8Array(full);
  dag[0] = 1;
  for (let mask = 1; mask < full; mask++) {
    pop[mask] = pop[mask >> 1] + (mask & 1);
    for (let rest = mask; rest; rest &= rest - 1) {
      const low = rest & -rest;
      const v = 31 - Math.clz32(low);
      // v can go last if nothing in mask must follow it.
      if ((out[v] & mask) === 0 && dag[mask ^ low]) {
        dag[mask] = 1;
        break;
      }
    }
  }

  // Letters outside the single-use set appear twice (once at each end),
  // so the shortest supersequences keep the largest acyclic sets.
  let best = 0;
  for (let mask = 0; mask < full; mask++) if (dag[mask] && pop[mask] > best) best = pop[mask];
  const result = [];
  for (let mask = 0; mask < full; mask++) {
    if (!dag[mask] || pop[mask] !== best) continue;
    const freq = new Array(26).fill(0);
    letters.forEach((c, i) => {
      freq[c.charCodeAt(0) - 97] = (mask >> i) & 1 ? 1 : 2;
    });
    result.push(freq);
  }
  return result;
};

module.exports = { supersequences };
