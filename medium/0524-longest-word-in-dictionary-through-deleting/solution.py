from typing import List


class Solution:
    def findLongestWord(self, s: str, dictionary: List[str]) -> str:
        def fits(word: str) -> bool:
            i = 0  # next letter of word to match
            for ch in s:
                if i < len(word) and word[i] == ch:
                    i += 1
            return i == len(word)

        best = ""
        for word in dictionary:
            # Only test words that would beat the current best: longer, or same length and smaller.
            if len(word) > len(best) or (len(word) == len(best) and word < best):
                if fits(word):
                    best = word
        return best
