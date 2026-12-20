class Solution:
    def backspaceCompare(self, s: str, t: str) -> bool:
        i, j = len(s) - 1, len(t) - 1
        while True:
            i = self._next_kept(s, i)
            j = self._next_kept(t, j)
            if i < 0 or j < 0:
                return i < 0 and j < 0
            if s[i] != t[j]:
                return False
            i -= 1
            j -= 1

    @staticmethod
    def _next_kept(text: str, i: int) -> int:
        # Index of the last character at or before i that survives the backspaces, or -1.
        skip = 0
        while i >= 0:
            if text[i] == "#":
                skip += 1
            elif skip > 0:
                skip -= 1
            else:
                return i
            i -= 1
        return -1
