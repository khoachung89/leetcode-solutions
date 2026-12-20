from typing import List


class Solution:
    def maximumScore(self, nums: List[int], k: int) -> int:
        n = len(nums)
        i = j = k
        low = nums[k]
        best = low
        while i > 0 or j < n - 1:
            # Grow toward the larger neighbour so the minimum drops as slowly as possible.
            left = nums[i - 1] if i > 0 else -1
            right = nums[j + 1] if j < n - 1 else -1
            if left >= right:
                i -= 1
                low = min(low, left)
            else:
                j += 1
                low = min(low, right)
            best = max(best, low * (j - i + 1))
        return best
