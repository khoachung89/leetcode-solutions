from typing import List


class Solution:
    def mapWordWeights(self, words: List[str], weights: List[int]) -> str:
        out = []
        for w in words:
            total = sum(weights[ord(c) - 97] for c in w)
            out.append(chr(ord("z") - total % 26))
        return "".join(out)
