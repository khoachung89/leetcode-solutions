export function calculateScore(instructions: string[], values: number[]): number {
  const n = instructions.length;
  const seen = new Array<boolean>(n).fill(false);
  let score = 0;
  let i = 0;
  while (i >= 0 && i < n && !seen[i]) {
    seen[i] = true;
    if (instructions[i] === "add") {
      score += values[i];
      i++;
    } else {
      i += values[i];
    }
  }
  return score;
}
