class Solution:
    def largestVariance(self, s: str) -> int:
        present = sorted(set(s))
        NEG = -(10**9)
        best = 0
        for a in present:          # the letter counted +1 (should be frequent)
            for b in present:      # the letter counted -1 (must appear)
                if a == b:
                    continue
                # any_end: best sum of a substring ending here (empty allowed = 0)
                # with_b: best sum of a substring ending here that contains a b
                any_end = 0
                with_b = NEG
                for c in s:
                    if c == a:
                        any_end += 1
                        with_b += 1
                    elif c == b:
                        # extend anything (or start fresh) and now it contains b
                        with_b = max(any_end, 0) - 1
                        any_end = max(any_end, 0) - 1
                    else:
                        continue
                    any_end = max(any_end, 0)
                    if with_b > best:
                        best = with_b
        return best
