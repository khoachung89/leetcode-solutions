export function maxDepthAfterSplit(seq: string): number[] {
  const answer: number[] = [];
  let depth = 0;
  for (const ch of seq) {
    if (ch === "(") {
      depth++;
      answer.push(depth % 2); // odd levels go to one string, even levels to the other
    } else {
      answer.push(depth % 2); // a ')' closes the level of its own '('
      depth--;
    }
  }
  return answer;
}
