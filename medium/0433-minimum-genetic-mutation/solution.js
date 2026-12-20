/**
 * @param {string} startGene
 * @param {string} endGene
 * @param {string[]} bank
 * @return {number}
 */
var minMutation = function (startGene, endGene, bank) {
  if (startGene === endGene) return 0;
  const unseen = new Set(bank); // genes we may still step onto
  if (!unseen.has(endGene)) return -1;
  let queue = [startGene];
  let steps = 0;
  while (queue.length > 0) {
    steps++;
    const next = [];
    for (const gene of queue) {
      for (let i = 0; i < gene.length; i++) {
        for (const c of "ACGT") {
          if (c === gene[i]) continue;
          const cand = gene.slice(0, i) + c + gene.slice(i + 1);
          if (unseen.has(cand)) {
            if (cand === endGene) return steps;
            unseen.delete(cand);
            next.push(cand);
          }
        }
      }
    }
    queue = next;
  }
  return -1;
};

module.exports = { minMutation };
