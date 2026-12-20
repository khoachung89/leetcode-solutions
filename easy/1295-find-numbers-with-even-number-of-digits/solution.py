from typing import List


class Solution:
    def findNumbers(self, nums: List[int]) -> int:
        count = 0
        for x in nums:
            digits = 0
            while x > 0:  # count digits by repeated division (x >= 1)
                x //= 10
                digits += 1
            if digits % 2 == 0:
                count += 1
        return count
