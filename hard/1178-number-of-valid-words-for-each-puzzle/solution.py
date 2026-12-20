from collections import Counter
from typing import List


class Solution:
    def findNumOfValidWords(self, words: List[str], puzzles: List[str]) -> List[int]:
        def mask_of(s: str) -> int:
            m = 0
            for ch in s:
                m |= 1 << (ord(ch) - 97)
            return m

        # Only the set of letters of a word matters. Words with more than 7 distinct
        # letters can never fit inside a 7-letter puzzle.
        count = Counter()
        for w in words:
            m = mask_of(w)
            if m.bit_count() <= 7:
                count[m] += 1

        res = []
        for p in puzzles:
            first = 1 << (ord(p[0]) - 97)
            rest = mask_of(p[1:]) & ~first
            # Enumerate every subset of the other letters (at most 2^6 = 64),
            # always adding the first letter.
            total = 0
            sub = rest
            while True:
                total += count.get(sub | first, 0)
                if sub == 0:
                    break
                sub = (sub - 1) & rest
            res.append(total)
        return res
