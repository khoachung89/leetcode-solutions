from typing import List


class Solution:
    def findKDistantIndices(self, nums: List[int], key: int, k: int) -> List[int]:
        n = len(nums)
        result = []
        nxt = 0  # smallest index not yet added
        for j, x in enumerate(nums):
            if x == key:
                # Every index within k of j qualifies; skip the ones already added.
                for i in range(max(nxt, j - k), min(n - 1, j + k) + 1):
                    result.append(i)
                nxt = max(nxt, min(n - 1, j + k) + 1)
        return result
