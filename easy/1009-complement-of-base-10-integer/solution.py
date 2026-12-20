class Solution:
    def bitwiseComplement(self, n: int) -> int:
        # Build a mask of ones as wide as n's binary form (0 counts as one digit).
        mask = 1
        while mask < n:
            mask = (mask << 1) | 1
        return n ^ mask
