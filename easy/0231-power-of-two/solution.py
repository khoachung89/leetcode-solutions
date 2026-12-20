class Solution:
    def isPowerOfTwo(self, n: int) -> bool:
        # A power of two has exactly one set bit; n & (n - 1) clears the lowest set bit.
        return n > 0 and (n & (n - 1)) == 0
