from typing import List


class Solution:
    def leftRightDifference(self, nums: List[int]) -> List[int]:
        right = sum(nums)
        left = 0
        answer = []
        for x in nums:
            right -= x
            answer.append(abs(left - right))
            left += x
        return answer
