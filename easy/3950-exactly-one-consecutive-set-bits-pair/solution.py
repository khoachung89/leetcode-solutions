class Solution:
    def consecutiveSetBits(self, n: int) -> bool:
        # bit i of n & (n >> 1) is set exactly when bits i and i + 1 of n are both set
        pairs = n & (n >> 1)
        return pairs != 0 and pairs & (pairs - 1) == 0  # exactly one such bit
