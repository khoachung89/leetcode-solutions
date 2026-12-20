from typing import List


class Solution:
    def maxNumOfSubstrings(self, s: str) -> List[str]:
        first, last = {}, {}
        for i, c in enumerate(s):
            first.setdefault(c, i)
            last[c] = i

        # For each letter, the smallest valid substring that starts at its first occurrence.
        intervals = []
        for c in first:
            lo, hi = first[c], last[c]
            i, ok = lo, True
            while i <= hi:
                d = s[i]
                if first[d] < lo:  # a letter inside also occurs before lo: no valid substring starts here
                    ok = False
                    break
                hi = max(hi, last[d])
                i += 1
            if ok:
                intervals.append((hi, lo))

        # Valid intervals are nested or disjoint: take them by smallest right end.
        intervals.sort()
        ans, prev_end = [], -1
        for hi, lo in intervals:
            if lo > prev_end:
                ans.append(s[lo:hi + 1])
                prev_end = hi
        return ans
