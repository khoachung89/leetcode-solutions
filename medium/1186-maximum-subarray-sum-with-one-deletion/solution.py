from typing import List


class Solution:
    def maximumSum(self, arr: List[int]) -> int:
        keep = arr[0]  # best sum ending here, nothing deleted
        drop = float("-inf")  # best sum ending here, exactly one deletion
        best = arr[0]
        for x in arr[1:]:
            drop = max(drop + x, keep)  # extend a deleted run, or delete x itself
            keep = max(keep + x, x)
            best = max(best, keep, drop)
        return best
