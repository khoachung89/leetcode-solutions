class Solution:
    def minimumCost(self, s: str) -> int:
        n = len(s)
        total = 0
        for i in range(1, n):
            if s[i] != s[i - 1]:
                # fix the boundary by flipping the prefix s[:i] or the suffix s[i:]
                total += min(i, n - i)
        return total
