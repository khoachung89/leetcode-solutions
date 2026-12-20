from typing import List


class Solution:
    def mostWordsFound(self, sentences: List[str]) -> int:
        # Words are separated by single spaces, so a sentence has (spaces + 1) words.
        return max(s.count(" ") + 1 for s in sentences)
