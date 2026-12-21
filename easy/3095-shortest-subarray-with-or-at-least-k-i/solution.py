from typing import List


class Solution:
    def minimumSubarrayLength(self, nums: List[int], k: int) -> int:
        n = len(nums)
        best = n + 1
        for i in range(n):
            acc = 0
            # OR only grows as the subarray extends, so stop at the first hit
            for j in range(i, min(n, i + best - 1)):
                acc |= nums[j]
                if acc >= k:
                    best = j - i + 1
                    break
        return best if best <= n else -1
