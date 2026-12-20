class Solution:
    def minNonZeroProduct(self, p: int) -> int:
        MOD = 1_000_000_007
        top = (1 << p) - 1  # the largest number, kept as is
        # the other numbers pair up into (top - 1) * 1, and there are 2^(p-1) - 1 such pairs
        pairs = (1 << (p - 1)) - 1
        return top % MOD * pow((top - 1) % MOD, pairs, MOD) % MOD
