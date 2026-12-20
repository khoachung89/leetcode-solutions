class Solution:
    def countHomogenous(self, s: str) -> int:
        MOD = 10**9 + 7
        total = run = 0
        for i, ch in enumerate(s):
            run = run + 1 if i > 0 and ch == s[i - 1] else 1
            total += run  # substrings of the run that end at i
        return total % MOD
