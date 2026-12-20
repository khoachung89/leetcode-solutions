from collections import Counter
from typing import List


class Solution:
    def longestPalindrome(self, words: List[str]) -> int:
        count = Counter(words)
        length = 0
        has_center = False
        for w, c in count.items():
            if w[0] == w[1]:
                # Same-letter words pair with themselves; one leftover may sit in the middle.
                length += (c // 2) * 4
                if c % 2 == 1:
                    has_center = True
            elif w[0] < w[1]:
                # Count each mirrored pair once, from its smaller spelling.
                length += min(c, count.get(w[::-1], 0)) * 4
        return length + (2 if has_center else 0)
