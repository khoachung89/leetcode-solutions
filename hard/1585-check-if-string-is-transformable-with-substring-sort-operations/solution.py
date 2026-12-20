from collections import deque


class Solution:
    def isTransformable(self, s: str, t: str) -> bool:
        # Positions in s of each digit, in increasing order.
        pos = [deque() for _ in range(10)]
        for i, ch in enumerate(s):
            pos[ord(ch) - 48].append(i)
        for ch in t:
            d = ord(ch) - 48
            if not pos[d]:
                return False  # t needs more of this digit than s has
            i = pos[d][0]
            # A smaller digit still waiting to the left of i blocks it:
            # sorting can only move d left past larger digits.
            for smaller in range(d):
                if pos[smaller] and pos[smaller][0] < i:
                    return False
            pos[d].popleft()
        return True
