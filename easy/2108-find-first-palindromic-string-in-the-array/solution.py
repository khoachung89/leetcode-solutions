from typing import List


class Solution:
    def firstPalindrome(self, words: List[str]) -> str:
        for w in words:
            i, j = 0, len(w) - 1
            while i < j and w[i] == w[j]:  # compare from both ends inward
                i += 1
                j -= 1
            if i >= j:
                return w
        return ""
