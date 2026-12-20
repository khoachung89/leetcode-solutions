from typing import List


class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        answer = [1] * n
        # Pass 1: answer[i] = product of everything left of i.
        prefix = 1
        for i in range(n):
            answer[i] = prefix
            prefix *= nums[i]
        # Pass 2: multiply in the product of everything right of i.
        suffix = 1
        for i in range(n - 1, -1, -1):
            answer[i] *= suffix
            suffix *= nums[i]
        return answer
