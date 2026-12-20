class Solution:
    def maxValue(self, n: str, x: int) -> str:
        d = str(x)
        if n[0] == "-":
            # Negative: make the magnitude as small as possible.
            i = 1
            while i < len(n) and n[i] <= d:
                i += 1
        else:
            # Positive: make the number as large as possible.
            i = 0
            while i < len(n) and n[i] >= d:
                i += 1
        return n[:i] + d + n[i:]
