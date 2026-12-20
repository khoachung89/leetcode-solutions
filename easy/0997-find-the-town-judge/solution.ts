export function findJudge(n: number, trust: number[][]): number {
  // score = (people who trust me) - (people I trust); only the judge reaches n - 1.
  const score: number[] = new Array(n + 1).fill(0);
  for (const [a, b] of trust) {
    score[a]--;
    score[b]++;
  }
  for (let person = 1; person <= n; person++) {
    if (score[person] === n - 1) return person;
  }
  return -1;
}
