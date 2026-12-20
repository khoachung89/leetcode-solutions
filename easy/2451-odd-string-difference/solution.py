from typing import List


class Solution:
    def oddString(self, words: List[str]) -> str:
        def key(w: str) -> tuple:
            return tuple(ord(w[i + 1]) - ord(w[i]) for i in range(len(w) - 1))

        groups = {}  # difference array -> words that have it
        for w in words:
            groups.setdefault(key(w), []).append(w)
        for ws in groups.values():
            if len(ws) == 1:
                return ws[0]
        return ""
