from typing import List


class Solution:
    def minimumAverage(self, nums: List[int]) -> float:
        a = sorted(nums)
        n = len(a)
        # the k-th removal pairs the k-th smallest with the k-th largest
        best = min(a[i] + a[n - 1 - i] for i in range(n // 2))
        return best / 2
