class Solution:
    def maxPower(self, s: str) -> int:
        best = run = 1
        for i in range(1, len(s)):
            # Extend the current run of equal letters, or start a new one.
            run = run + 1 if s[i] == s[i - 1] else 1
            best = max(best, run)
        return best
