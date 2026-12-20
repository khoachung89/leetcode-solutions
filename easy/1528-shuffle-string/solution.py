from typing import List


class Solution:
    def restoreString(self, s: str, indices: List[int]) -> str:
        out = [""] * len(s)
        for c, i in zip(s, indices):
            out[i] = c  # the character goes straight to its target slot
        return "".join(out)
