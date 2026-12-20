class Solution:
    def longestIdealString(self, s: str, k: int) -> int:
        best = [0] * 26  # best[c]: longest ideal subsequence ending with letter c
        for ch in s:
            c = ord(ch) - 97
            lo, hi = max(0, c - k), min(25, c + k)
            best[c] = max(best[lo:hi + 1]) + 1
        return max(best)
