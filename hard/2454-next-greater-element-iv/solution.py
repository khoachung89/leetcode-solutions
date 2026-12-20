from typing import List


class Solution:
    def secondGreaterElement(self, nums: List[int]) -> List[int]:
        ans = [-1] * len(nums)
        first = []   # indices still waiting for their first greater element (values decreasing)
        second = []  # indices that saw one greater element, waiting for the second (values decreasing)
        for i, x in enumerate(nums):
            while second and nums[second[-1]] < x:
                ans[second.pop()] = x
            moved = []
            while first and nums[first[-1]] < x:
                moved.append(first.pop())
            second.extend(reversed(moved))  # keep the decreasing order
            first.append(i)
        return ans
