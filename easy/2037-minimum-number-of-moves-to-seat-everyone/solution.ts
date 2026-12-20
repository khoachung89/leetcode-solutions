export function minMovesToSeat(seats: number[], students: number[]): number {
  // Matching the i-th smallest seat with the i-th smallest student is optimal.
  const a = [...seats].sort((p, q) => p - q);
  const b = [...students].sort((p, q) => p - q);
  let moves = 0;
  for (let i = 0; i < a.length; i++) moves += Math.abs(a[i] - b[i]);
  return moves;
}
