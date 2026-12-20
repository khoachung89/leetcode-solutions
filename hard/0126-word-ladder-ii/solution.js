/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {string[][]}
 */
var findLadders = function (beginWord, endWord, wordList) {
  const unseen = new Set(wordList);
  if (!unseen.has(endWord)) return [];
  unseen.delete(beginWord);

  // BFS by levels; parents[w] = words on the previous level that reach w in one step.
  const parents = new Map();
  let level = [beginWord];
  let found = false;
  while (level.length && !found) {
    const nxt = new Map();
    for (const word of level) {
      for (let i = 0; i < word.length; i++) {
        for (let c = 97; c <= 122; c++) {
          const cand = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
          if (!unseen.has(cand)) continue;
          if (!nxt.has(cand)) nxt.set(cand, []);
          nxt.get(cand).push(word);
          if (cand === endWord) found = true;
        }
      }
    }
    for (const [w, ps] of nxt) {
      unseen.delete(w); // a word is only used on its shortest level
      parents.set(w, ps);
    }
    level = [...nxt.keys()];
  }
  if (!found) return [];

  // Walk the parent links back from endWord; every route is a shortest ladder.
  const result = [];
  const path = [endWord];
  const back = (word) => {
    if (word === beginWord) {
      result.push([...path].reverse());
      return;
    }
    for (const p of parents.get(word)) {
      path.push(p);
      back(p);
      path.pop();
    }
  };
  back(endWord);
  return result;
};

module.exports = { findLadders };
