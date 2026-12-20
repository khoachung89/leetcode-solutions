from typing import List


class Solution:
    def longestStrChain(self, words: List[str]) -> int:
        # chain[w]: length of the longest chain that ends with word w.
        chain = {}
        best = 0
        for w in sorted(words, key=len):  # every predecessor is one letter shorter
            length = 1
            for i in range(len(w)):
                prev = w[:i] + w[i + 1:]  # drop one letter
                if prev in chain:
                    length = max(length, chain[prev] + 1)
            chain[w] = length
            best = max(best, length)
        return best
