export function executeInstructions(n: number, startPos: number[], s: string): number[] {
  const dr: Record<string, number> = { L: 0, R: 0, U: -1, D: 1 };
  const dc: Record<string, number> = { L: -1, R: 1, U: 0, D: 0 };
  const m = s.length;
  const answer: number[] = new Array(m);
  for (let i = 0; i < m; i++) {
    let r = startPos[0];
    let c = startPos[1];
    let count = 0;
    for (let j = i; j < m; j++) {
      r += dr[s[j]];
      c += dc[s[j]];
      if (r < 0 || r >= n || c < 0 || c >= n) break;
      count++;
    }
    answer[i] = count;
  }
  return answer;
}
