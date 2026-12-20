from typing import List


class Solution:
    def findAndReplacePattern(self, words: List[str], pattern: str) -> List[str]:
        def matches(word: str) -> bool:
            # A valid letter mapping is a bijection: check both directions.
            fwd, back = {}, {}
            for w, p in zip(word, pattern):
                if fwd.setdefault(w, p) != p or back.setdefault(p, w) != w:
                    return False
            return True

        return [w for w in words if len(w) == len(pattern) and matches(w)]
