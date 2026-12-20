from typing import List


class Solution:
    def smallestSubarrays(self, nums: List[int]) -> List[int]:
        n = len(nums)
        nearest = [-1] * 31  # nearest[b]: smallest index >= i whose value has bit b
        ans = [1] * n
        for i in range(n - 1, -1, -1):
            x = nums[i]
            for b in range(31):
                if x >> b & 1:
                    nearest[b] = i
            reach = i
            for b in range(31):
                if nearest[b] > reach:
                    reach = nearest[b]
            ans[i] = reach - i + 1
        return ans
