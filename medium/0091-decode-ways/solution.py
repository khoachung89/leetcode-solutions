class Solution:
    def numDecodings(self, s: str) -> int:
        # prev2 = ways to decode s[:i-1], prev1 = ways to decode s[:i]
        prev2, prev1 = 1, 1 if s[0] != "0" else 0
        for i in range(1, len(s)):
            cur = 0
            if s[i] != "0":
                cur += prev1  # s[i] alone is a letter 1-9
            two = int(s[i - 1:i + 1])
            if 10 <= two <= 26:
                cur += prev2  # s[i-1..i] together is a letter 10-26
            prev2, prev1 = prev1, cur
        return prev1
