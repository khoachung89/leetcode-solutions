from typing import List


class Solution:
    def closestToTarget(self, arr: List[int], target: int) -> int:
        best = abs(arr[0] - target)
        ends = set()  # every AND value of a subarray ending at the current index
        for x in arr:
            ends = {v & x for v in ends}
            ends.add(x)
            for v in ends:
                best = min(best, abs(v - target))
        return best
