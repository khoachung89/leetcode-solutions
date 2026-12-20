class Solution:
    def findLUSlength(self, a: str, b: str) -> int:
        # Equal strings share every subsequence; otherwise the longer string
        # (either one if lengths tie) is not a subsequence of the other.
        return -1 if a == b else max(len(a), len(b))
