from typing import List


class Solution:
    def isSelfCrossing(self, distance: List[int]) -> bool:
        d = distance
        for i in range(3, len(d)):
            # Case 1: segment i crosses segment i-3 (a closing square corner).
            if d[i] >= d[i - 2] and d[i - 1] <= d[i - 3]:
                return True
            # Case 2: segment i meets segment i-4 head-on (lines i-1 and i-3 overlap).
            if i >= 4 and d[i - 1] == d[i - 3] and d[i] + d[i - 4] >= d[i - 2]:
                return True
            # Case 3: segment i crosses segment i-5 (spiral turning back inward).
            if (i >= 5 and d[i - 2] >= d[i - 4] and d[i] + d[i - 4] >= d[i - 2]
                    and d[i - 1] <= d[i - 3] and d[i - 1] + d[i - 5] >= d[i - 3]):
                return True
        return False
