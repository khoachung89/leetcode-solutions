from typing import List


class Solution:
    def countDigitOccurrences(self, nums: List[int], digit: int) -> int:
        count = 0
        for x in nums:
            while x > 0:  # every value is at least 1
                if x % 10 == digit:
                    count += 1
                x //= 10
        return count
