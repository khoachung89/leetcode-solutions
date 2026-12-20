export function timeRequiredToBuy(tickets: number[], k: number): number {
  const need = tickets[k];
  let total = 0;
  for (let i = 0; i < tickets.length; i++) {
    // people up to k buy at most `need` tickets before k finishes; people behind k get one round fewer
    total += Math.min(tickets[i], i <= k ? need : need - 1);
  }
  return total;
}
