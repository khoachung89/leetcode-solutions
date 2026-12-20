class Solution:
    def numSub(self, s: str) -> int:
        MOD = 10**9 + 7
        total = run = 0
        for ch in s:
            run = run + 1 if ch == "1" else 0
            total += run  # substrings of ones that end at this position
        return total % MOD
