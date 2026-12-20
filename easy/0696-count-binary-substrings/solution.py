class Solution:
    def countBinarySubstrings(self, s: str) -> int:
        # Between two neighbouring runs of lengths prev and cur, exactly
        # min(prev, cur) valid substrings straddle the boundary.
        total = 0
        prev, cur = 0, 1
        for i in range(1, len(s)):
            if s[i] == s[i - 1]:
                cur += 1
            else:
                total += min(prev, cur)
                prev, cur = cur, 1
        return total + min(prev, cur)
