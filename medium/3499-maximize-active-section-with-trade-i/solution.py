class Solution:
    def maxActiveSectionsAfterTrade(self, s: str) -> int:
        ones = s.count("1")
        best_gain = 0
        prev_zero_run = 0  # length of the previous block of '0's (0 if none yet)
        i, n = 0, len(s)
        while i < n:
            j = i
            while j < n and s[j] == s[i]:
                j += 1
            if s[i] == "0":
                run = j - i
                # erasing the '1' block between two zero runs merges them; then the merged block turns to '1'
                if prev_zero_run > 0:
                    best_gain = max(best_gain, prev_zero_run + run)
                prev_zero_run = run
            i = j
        return ones + best_gain
