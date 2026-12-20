export function minimumMoves(s: string): number {
  let moves = 0;
  let i = 0;
  while (i < s.length) {
    if (s[i] === "X") {
      moves++; // one move starting here clears s[i..i+2]
      i += 3;
    } else {
      i++;
    }
  }
  return moves;
}
