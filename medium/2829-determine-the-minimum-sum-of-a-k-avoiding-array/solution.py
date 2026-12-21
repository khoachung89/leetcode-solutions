class Solution:
    def minimumSum(self, n: int, k: int) -> int:
        # Take 1..m (m = min(n, k // 2)): no two of them sum to k.
        m = min(n, k // 2)
        rest = n - m
        # The other values start at k: nothing at or above k has a partner below it.
        return m * (m + 1) // 2 + rest * k + rest * (rest - 1) // 2
