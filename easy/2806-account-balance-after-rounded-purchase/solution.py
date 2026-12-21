class Solution:
    def accountBalanceAfterPurchase(self, purchaseAmount: int) -> int:
        # Adding 5 then dropping the last digit rounds to the nearest 10, ties going up.
        return 100 - (purchaseAmount + 5) // 10 * 10
