from typing import List


class Solution:
    def wordCount(self, startWords: List[str], targetWords: List[str]) -> int:
        def mask(word: str) -> int:
            m = 0
            for ch in word:
                m |= 1 << (ord(ch) - 97)
            return m

        # Letters never repeat inside a word and order can be rearranged freely,
        # so a word is fully described by its set of letters.
        start_masks = {mask(w) for w in startWords}
        count = 0
        for w in targetWords:
            m = mask(w)
            for ch in w:
                # Remove one letter: the rest must be some start word.
                if m ^ (1 << (ord(ch) - 97)) in start_masks:
                    count += 1
                    break
        return count
