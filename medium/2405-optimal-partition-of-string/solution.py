class Solution:
    def partitionString(self, s: str) -> int:
        parts = 1
        seen = 0  # bitmask of letters in the current piece
        for ch in s:
            bit = 1 << (ord(ch) - 97)
            if seen & bit:
                parts += 1
                seen = 0
            seen |= bit
        return parts
