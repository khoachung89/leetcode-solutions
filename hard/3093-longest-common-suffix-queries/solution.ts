export function stringIndices(wordsContainer: string[], wordsQuery: string[]): number[] {
  // trie over reversed words; best[node] = index of the shortest (then earliest) word through it
  const children: Map<string, number>[] = [new Map()];
  const best: number[] = [0];
  const len = (i: number): number => wordsContainer[i].length;
  for (let i = 0; i < wordsContainer.length; i++) {
    const w = wordsContainer[i];
    let node = 0;
    if (len(i) < len(best[0])) best[0] = i;
    for (let j = w.length - 1; j >= 0; j--) {
      let nxt = children[node].get(w[j]);
      if (nxt === undefined) {
        nxt = children.length;
        children[node].set(w[j], nxt);
        children.push(new Map());
        best.push(i);
      } else if (len(i) < len(best[nxt])) {
        best[nxt] = i; // strict: an earlier index wins a tie
      }
      node = nxt;
    }
  }
  return wordsQuery.map((q) => {
    let node = 0;
    for (let j = q.length - 1; j >= 0; j--) {
      const nxt = children[node].get(q[j]);
      if (nxt === undefined) break;
      node = nxt;
    }
    return best[node];
  });
}
