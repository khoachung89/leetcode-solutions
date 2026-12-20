class Solution:
    def hasAlternatingBits(self, n: int) -> bool:
        # Alternating bits: n XOR (n >> 1) is all ones, like 0b111.
        x = n ^ (n >> 1)
        # A run of ones plus one is a single power of two, so it shares no bit with x.
        return x & (x + 1) == 0
