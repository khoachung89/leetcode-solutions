class Solution:
    def firstMatchingIndex(self, s: str) -> int:
        n = len(s)
        # i and n-1-i form a mirrored pair, so checking the first half is enough;
        # for odd n the middle index always matches itself
        for i in range((n + 1) // 2):
            if s[i] == s[n - 1 - i]:
                return i
        return -1
