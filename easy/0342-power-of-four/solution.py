class Solution:
    def isPowerOfFour(self, n: int) -> bool:
        # A power of four is a power of two (exactly one set bit)
        # whose single bit sits at an even position: 0x55555555 = ...0101.
        return n > 0 and n & (n - 1) == 0 and n & 0x55555555 != 0
