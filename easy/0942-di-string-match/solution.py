from typing import List


class Solution:
    def diStringMatch(self, s: str) -> List[int]:
        # For 'I' take the smallest unused number (anything later is bigger);
        # for 'D' take the largest (anything later is smaller).
        lo, hi = 0, len(s)
        res = []
        for c in s:
            if c == "I":
                res.append(lo)
                lo += 1
            else:
                res.append(hi)
                hi -= 1
        res.append(lo)  # lo == hi: the one number left
        return res
