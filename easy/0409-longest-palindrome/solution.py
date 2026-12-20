from collections import Counter


class Solution:
    def longestPalindrome(self, s: str) -> int:
        length = 0
        has_odd = False
        for count in Counter(s).values():
            length += count // 2 * 2
            if count % 2:
                has_odd = True
        return length + (1 if has_odd else 0)
