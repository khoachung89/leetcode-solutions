from typing import List


class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        first = strs[0]
        # Vertical scan: compare column i of every word with the first word.
        for i, ch in enumerate(first):
            for word in strs[1:]:
                if i == len(word) or word[i] != ch:
                    return first[:i]
        return first
