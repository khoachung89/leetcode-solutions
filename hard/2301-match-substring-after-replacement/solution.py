from typing import List


class Solution:
    def matchReplacement(self, s: str, sub: str, mappings: List[List[str]]) -> bool:
        # can[a][b] is True when character a of sub may turn into character b
        can = [[False] * 128 for _ in range(128)]
        for old, new in mappings:
            can[ord(old)][ord(new)] = True
        n, m = len(s), len(sub)
        for i in range(n - m + 1):
            ok = True
            for j in range(m):
                a, b = sub[j], s[i + j]
                if a != b and not can[ord(a)][ord(b)]:
                    ok = False
                    break
            if ok:
                return True
        return False
