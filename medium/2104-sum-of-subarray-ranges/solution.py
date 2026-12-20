from typing import List


class Solution:
    def subArrayRanges(self, nums: List[int]) -> int:
        # sum of ranges = (sum of every subarray's max) - (sum of every subarray's min)
        return self._sumOfExtremes(nums, True) - self._sumOfExtremes(nums, False)

    def _sumOfExtremes(self, nums: List[int], use_max: bool) -> int:
        n = len(nums)
        total = 0
        stack: List[int] = []  # indices; values monotonic (decreasing for max, increasing for min)
        # sweep with a sentinel index n that pops everything at the end
        for i in range(n + 1):
            while stack and (
                i == n or (nums[stack[-1]] <= nums[i] if use_max else nums[stack[-1]] >= nums[i])
            ):
                j = stack.pop()
                left = stack[-1] if stack else -1
                # nums[j] is the extreme of every subarray starting in (left, j] and ending in [j, i)
                total += nums[j] * (j - left) * (i - j)
            stack.append(i)
        return total
