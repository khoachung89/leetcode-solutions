class Solution:
    def reverseDegree(self, s: str) -> int:
        # 'a' is worth 26, 'b' 25, ..., 'z' 1; multiply by the 1-based position
        return sum((26 - (ord(c) - ord("a"))) * (i + 1) for i, c in enumerate(s))
