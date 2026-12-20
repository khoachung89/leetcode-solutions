from typing import List


class Solution:
    def differenceOfSum(self, nums: List[int]) -> int:
        element_sum = 0
        digit_sum = 0
        for x in nums:
            element_sum += x
            while x:
                digit_sum += x % 10
                x //= 10
        # a number is never smaller than the sum of its digits
        return element_sum - digit_sum
