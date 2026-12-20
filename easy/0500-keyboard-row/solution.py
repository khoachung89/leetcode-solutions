from typing import List


class Solution:
    def findWords(self, words: List[str]) -> List[str]:
        row_of = {}
        for r, keys in enumerate(("qwertyuiop", "asdfghjkl", "zxcvbnm")):
            for ch in keys:
                row_of[ch] = r
        result = []
        for w in words:
            rows = {row_of[ch] for ch in w.lower()}
            if len(rows) == 1:
                result.append(w)
        return result
