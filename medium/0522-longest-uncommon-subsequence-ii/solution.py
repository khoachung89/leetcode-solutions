from typing import List


class Solution:
    def findLUSlength(self, strs: List[str]) -> int:
        def is_subseq(small: str, big: str) -> bool:
            i = 0
            for ch in big:
                if i < len(small) and small[i] == ch:
                    i += 1
            return i == len(small)

        # The answer, if any, is a whole string that fits inside no other string.
        best = -1
        for i, s in enumerate(strs):
            if len(s) <= best:
                continue
            if all(i == j or not is_subseq(s, t) for j, t in enumerate(strs)):
                best = len(s)
        return best
