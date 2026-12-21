from typing import List


class Solution:
    def countConsistent(self, nums: List[int]) -> int:
        n = len(nums)
        count = 0
        for l in range(n):
            a = m = nums[l]
            for r in range(l, n):
                a &= nums[r]
                m = min(m, nums[r])
                if a == m:
                    count += 1
        return count
