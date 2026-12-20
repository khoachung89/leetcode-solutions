from typing import List


class Solution:
    def minimumLengthEncoding(self, words: List[str]) -> int:
        # A word that is a suffix of another word can hide inside it for free.
        keep = set(words)
        for word in words:
            for k in range(1, len(word)):
                keep.discard(word[k:])  # drop every proper suffix
        # Each remaining word costs its length plus one '#'.
        return sum(len(word) + 1 for word in keep)
