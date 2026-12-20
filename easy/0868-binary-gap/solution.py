class Solution:
    def binaryGap(self, n: int) -> int:
        best = 0
        last = -1  # position of the previous 1 bit, -1 before the first one
        pos = 0
        while n > 0:
            if n & 1:
                if last >= 0:
                    best = max(best, pos - last)
                last = pos
            n >>= 1
            pos += 1
        return best
