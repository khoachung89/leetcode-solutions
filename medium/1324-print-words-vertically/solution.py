from typing import List


class Solution:
    def printVertically(self, s: str) -> List[str]:
        words = s.split()
        height = max(len(w) for w in words)
        result = []
        for i in range(height):
            # Column i: the i-th letter of every word, a space where a word is too short.
            row = "".join(w[i] if i < len(w) else " " for w in words)
            result.append(row.rstrip())  # no trailing spaces allowed
        return result
