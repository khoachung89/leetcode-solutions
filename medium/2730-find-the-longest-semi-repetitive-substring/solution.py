class Solution:
    def longestSemiRepetitiveSubstring(self, s: str) -> int:
        best = 1
        left = 0
        pairs = 0  # equal adjacent pairs inside s[left..right]
        for right in range(1, len(s)):
            if s[right] == s[right - 1]:
                pairs += 1
            while pairs > 1:
                if s[left] == s[left + 1]:
                    pairs -= 1
                left += 1
            best = max(best, right - left + 1)
        return best
