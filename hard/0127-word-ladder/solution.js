/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {number}
 */
var ladderLength = function (beginWord, endWord, wordList) {
  const unseen = new Set(wordList);
  if (!unseen.has(endWord)) return 0;
  unseen.delete(beginWord);
  unseen.delete(endWord);

  // Bidirectional BFS: grow whichever frontier is smaller until they touch.
  let front = new Set([beginWord]);
  let back = new Set([endWord]);
  let length = 1; // words on the shortest chain found so far between the two frontiers
  while (front.size && back.size) {
    if (front.size > back.size) [front, back] = [back, front];
    const nxt = new Set();
    for (const word of front) {
      for (let i = 0; i < word.length; i++) {
        for (let c = 97; c <= 122; c++) {
          const cand = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
          if (back.has(cand)) return length + 1;
          if (unseen.has(cand)) {
            unseen.delete(cand);
            nxt.add(cand);
          }
        }
      }
    }
    front = nxt;
    length++;
  }
  return 0;
};

module.exports = { ladderLength };
