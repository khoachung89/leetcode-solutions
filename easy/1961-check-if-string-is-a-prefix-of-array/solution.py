from typing import List


class Solution:
    def isPrefixString(self, s: str, words: List[str]) -> bool:
        pos = 0
        for w in words:
            # the next word must match s exactly at pos
            if not s.startswith(w, pos):
                return False
            pos += len(w)
            if pos == len(s):
                return True
        return False
