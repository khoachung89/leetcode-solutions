export function matchPlayersAndTrainers(players: number[], trainers: number[]): number {
  players.sort((a, b) => a - b);
  trainers.sort((a, b) => a - b);
  let i = 0; // next unmatched player (weakest first)
  for (const t of trainers) {
    if (i < players.length && players[i] <= t) i++;
  }
  return i;
}
