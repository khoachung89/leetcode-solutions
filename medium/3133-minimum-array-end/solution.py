class Solution:
    def minEnd(self, n: int, x: int) -> int:
        result = x
        rest = n - 1  # the last element is the (n-1)-th number above x that keeps x's bits
        bit = 1
        while rest:
            if not x & bit:  # free position: put the next bit of n - 1 here
                if rest & 1:
                    result |= bit
                rest >>= 1
            bit <<= 1
        return result
