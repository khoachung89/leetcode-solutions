class Solution:
    def findTheLongestBalancedSubstring(self, s: str) -> int:
        best = 0
        i, n = 0, len(s)
        while i < n:
            zeros = ones = 0
            while i < n and s[i] == "0":
                zeros += 1
                i += 1
            while i < n and s[i] == "1":
                ones += 1
                i += 1
            best = max(best, 2 * min(zeros, ones))
        return best
