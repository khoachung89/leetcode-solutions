from typing import List


class Solution:
    def sumZero(self, n: int) -> List[int]:
        # Pair every k with -k; an odd n also gets a 0 in the middle.
        res = []
        for k in range(1, n // 2 + 1):
            res.append(k)
            res.append(-k)
        if n % 2 == 1:
            res.append(0)
        return res
