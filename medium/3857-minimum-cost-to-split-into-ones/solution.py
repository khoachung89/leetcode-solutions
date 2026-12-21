class Solution:
    def minCost(self, n: int) -> int:
        # Splitting x into a + b costs a * b: the number of pairs of unit pieces
        # that this split separates. Every pair of the n units is separated
        # exactly once, so every strategy costs C(n, 2).
        return n * (n - 1) // 2
