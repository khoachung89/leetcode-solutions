class Solution:
    def flowerGame(self, n: int, m: int) -> int:
        # Alice wins exactly when x + y is odd; that holds for half of all pairs, rounded down.
        return n * m // 2
