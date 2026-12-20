export function getWinner(arr: number[], k: number): number {
  let champion = arr[0];
  let wins = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > champion) {
      champion = arr[i];
      wins = 1;
    } else {
      wins++;
    }
    if (wins === k) return champion;
  }
  // After one pass the champion is the maximum, which never loses again.
  return champion;
}
