export function ladderLength(beginWord: string, endWord: string, wordList: string[]): number {
  const unseen = new Set(wordList);
  if (!unseen.has(endWord)) return 0;
  unseen.delete(beginWord);
  unseen.delete(endWord);

  // Bidirectional BFS: grow whichever frontier is smaller until they touch.
  let front = new Set<string>([beginWord]);
  let back = new Set<string>([endWord]);
  let length = 1; // words on the shortest chain found so far between the two frontiers
  while (front.size && back.size) {
    if (front.size > back.size) [front, back] = [back, front];
    const nxt = new Set<string>();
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
}
