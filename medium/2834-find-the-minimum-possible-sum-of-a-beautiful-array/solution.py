class Solution:
    def minimumPossibleSum(self, n: int, target: int) -> int:
        MOD = 10**9 + 7
        # 1..m are safe together: two of them never reach target (m = target // 2).
        m = min(n, target // 2)
        rest = n - m
        # The remaining values are target, target + 1, ..., target + rest - 1.
        total = m * (m + 1) // 2 + rest * target + rest * (rest - 1) // 2
        return total % MOD
