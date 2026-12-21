export function accountBalanceAfterPurchase(purchaseAmount: number): number {
  // Adding 5 then dropping the last digit rounds to the nearest 10, ties going up.
  return 100 - Math.floor((purchaseAmount + 5) / 10) * 10;
}
