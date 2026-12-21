class Solution:
    def minCuttingCost(self, n: int, m: int, k: int) -> int:
        # At most one log can be longer than k; cut it into k and the rest.
        if n > k:
            return k * (n - k)
        if m > k:
            return k * (m - k)
        return 0
