class Solution:
    def longestContinuousSubstring(self, s: str) -> int:
        best = run = 1
        for i in range(1, len(s)):
            # extend the run when this letter is the one right after the previous letter
            run = run + 1 if ord(s[i]) == ord(s[i - 1]) + 1 else 1
            best = max(best, run)
        return best
