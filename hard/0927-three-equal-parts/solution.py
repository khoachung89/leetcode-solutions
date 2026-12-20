from typing import List


class Solution:
    def threeEqualParts(self, arr: List[int]) -> List[int]:
        n = len(arr)
        ones = sum(arr)
        if ones % 3:
            return [-1, -1]
        if ones == 0:
            return [0, n - 1]  # every part is zero
        k = ones // 3
        # starts of the three parts' significant bits: the 1st, (k+1)th and (2k+1)th '1'
        starts = []
        seen = 0
        for i, v in enumerate(arr):
            if v == 1:
                if seen in (0, k, 2 * k):
                    starts.append(i)
                seen += 1
        p1, p2, p3 = starts
        # The third part runs to the end, so it fixes the pattern (trailing zeros too).
        while p3 < n and arr[p1] == arr[p2] == arr[p3]:
            p1 += 1
            p2 += 1
            p3 += 1
        return [p1 - 1, p2] if p3 == n else [-1, -1]
