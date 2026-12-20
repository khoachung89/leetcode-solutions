export function cycleLengthQueries(n: number, queries: number[][]): number[] {
  const answer: number[] = [];
  for (const [qa, qb] of queries) {
    let a = qa, b = qb, edges = 0;
    while (a !== b) {
      // the larger label is never shallower, so lift it to its parent
      if (a > b) a >>= 1;
      else b >>= 1;
      edges++;
    }
    answer.push(edges + 1); // the added edge closes the cycle
  }
  return answer;
}
