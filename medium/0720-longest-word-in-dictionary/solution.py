from typing import List


class Solution:
    def longestWord(self, words: List[str]) -> str:
        # shorter words first, and alphabetical inside one length
        built = {""}
        best = ""
        for word in sorted(words, key=lambda w: (len(w), w)):
            if word[:-1] in built:
                built.add(word)
                if len(word) > len(best):
                    best = word  # the first buildable word of a new length is the smallest one
        return best
