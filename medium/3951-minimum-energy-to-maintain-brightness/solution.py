from typing import List


class Solution:
    def minEnergy(self, n: int, brightness: int, intervals: List[List[int]]) -> int:
        # b bulbs can light min(n, 3b) positions (place them at 1, 4, 7, ...),
        # so every active time unit needs ceil(brightness / 3) bulbs
        bulbs = (brightness + 2) // 3
        # count the active time units: length of the union of the intervals
        total = 0
        cur_s = cur_e = None
        for s, e in sorted(intervals):
            if cur_e is None or s > cur_e + 1:
                if cur_e is not None:
                    total += cur_e - cur_s + 1
                cur_s, cur_e = s, e
            else:
                cur_e = max(cur_e, e)
        total += cur_e - cur_s + 1
        return bulbs * total
