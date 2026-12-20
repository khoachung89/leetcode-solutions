from typing import List


class Solution:
    def longestValidSubstring(self, word: str, forbidden: List[str]) -> int:
        banned = set(forbidden)
        max_len = max(len(f) for f in forbidden)
        best = 0
        left = 0  # every substring of word[left..right] is allowed
        for right in range(len(word)):
            # only substrings ending at `right` are new; check the short ones
            for start in range(right, max(left, right - max_len + 1) - 1, -1):
                if word[start:right + 1] in banned:
                    left = start + 1
                    break
            best = max(best, right - left + 1)
        return best
