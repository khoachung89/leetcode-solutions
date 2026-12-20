from typing import List


class Solution:
    def validSubarraySize(self, nums: List[int], threshold: int) -> int:
        n = len(nums)
        left = [-1] * n  # index of the nearest smaller value on the left
        right = [n] * n  # index of the nearest smaller value on the right
        stack = []
        for i, v in enumerate(nums):
            while stack and nums[stack[-1]] > v:
                right[stack.pop()] = i
            left[i] = stack[-1] if stack else -1
            stack.append(i)
        for i, v in enumerate(nums):
            k = right[i] - left[i] - 1  # widest window where nums[i] is the minimum
            if v * k > threshold:  # v > threshold / k, without division
                return k
        return -1
