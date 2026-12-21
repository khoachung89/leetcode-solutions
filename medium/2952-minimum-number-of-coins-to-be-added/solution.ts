export function minimumAddedCoins(coins: number[], target: number): number {
  coins.sort((a, b) => a - b);
  let reach = 0; // every sum in 1..reach can be formed
  let added = 0;
  let i = 0;
  while (reach < target) {
    if (i < coins.length && coins[i] <= reach + 1) {
      reach += coins[i++];
    } else {
      reach += reach + 1; // add a coin worth reach + 1
      added++;
    }
  }
  return added;
}
