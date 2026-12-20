from typing import List


class Solution:
    def summaryRanges(self, nums: List[int]) -> List[str]:
        result = []
        i = 0
        n = len(nums)
        while i < n:
            start = i
            # Extend the run while the next value is exactly one more.
            while i + 1 < n and nums[i + 1] == nums[i] + 1:
                i += 1
            if start == i:
                result.append(str(nums[i]))
            else:
                result.append(f"{nums[start]}->{nums[i]}")
            i += 1
        return result
