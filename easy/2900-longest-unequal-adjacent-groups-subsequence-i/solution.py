from typing import List


class Solution:
    def getLongestSubsequence(self, words: List[str], groups: List[int]) -> List[str]:
        # Take the first word of every run of equal neighbouring groups.
        result = []
        for i, word in enumerate(words):
            if i == 0 or groups[i] != groups[i - 1]:
                result.append(word)
        return result
