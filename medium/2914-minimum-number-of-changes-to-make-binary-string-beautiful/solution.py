class Solution:
    def minChanges(self, s: str) -> int:
        # each aligned pair must become "00" or "11": one change fixes a mismatched pair
        return sum(s[i] != s[i + 1] for i in range(0, len(s), 2))
