from itertools import permutations


class Solution:
    def minimumString(self, a: str, b: str, c: str) -> str:
        def merge(s: str, t: str) -> str:
            # Shortest string that starts with s and contains t.
            if t in s:
                return s
            for k in range(min(len(s), len(t)), 0, -1):
                if s.endswith(t[:k]):
                    return s + t[k:]
            return s + t

        best = None
        for x, y, z in permutations((a, b, c)):
            cand = merge(merge(x, y), z)
            if best is None or (len(cand), cand) < (len(best), best):
                best = cand
        return best
