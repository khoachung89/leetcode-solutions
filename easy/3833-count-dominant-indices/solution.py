from typing import List


class Solution:
    def dominantIndices(self, nums: List[int]) -> int:
        n = len(nums)
        suffix = 0  # sum of nums[i + 1 ..]
        count = 0
        for i in range(n - 1, -1, -1):
            cnt = n - 1 - i
            # nums[i] > suffix / cnt, compared without division
            if cnt > 0 and nums[i] * cnt > suffix:
                count += 1
            suffix += nums[i]
        return count
