class Solution:
    def minimumPartition(self, s: str, k: int) -> int:
        parts = 1
        cur = 0
        for ch in s:
            d = ord(ch) - 48
            if d > k:
                return -1  # a single digit is already too big
            if cur * 10 + d > k:
                parts += 1  # close the current piece and start a new one
                cur = d
            else:
                cur = cur * 10 + d
        return parts
