class Solution:
    def concatenatedBinary(self, n: int) -> int:
        MOD = 1_000_000_007
        res = 0
        bits = 0  # bit length of the current number i
        for i in range(1, n + 1):
            if i & (i - 1) == 0:  # i is a power of two: one more bit
                bits += 1
            res = ((res << bits) | i) % MOD
        return res
