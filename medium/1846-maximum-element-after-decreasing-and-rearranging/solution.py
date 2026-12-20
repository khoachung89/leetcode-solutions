from typing import List


class Solution:
    def maximumElementAfterDecrementingAndRearranging(self, arr: List[int]) -> int:
        cur = 0
        for x in sorted(arr):
            cur = min(x, cur + 1)  # climb by one if this value allows it
        return cur
