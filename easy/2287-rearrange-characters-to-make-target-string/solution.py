from collections import Counter


class Solution:
    def rearrangeCharacters(self, s: str, target: str) -> int:
        have = Counter(s)
        need = Counter(target)
        # each copy of target uses need[c] letters c; the scarcest letter limits the copies
        return min(have[c] // k for c, k in need.items())
