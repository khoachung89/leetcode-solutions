export function canAliceWin(n: number): boolean {
  let take = 10;
  let aliceTurn = true;
  while (take > 0 && n >= take) {
    n -= take;
    take--;
    aliceTurn = !aliceTurn;
  }
  // the player whose turn it is now cannot move and loses
  return !aliceTurn;
}
