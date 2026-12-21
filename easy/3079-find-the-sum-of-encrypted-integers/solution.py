from typing import List


class Solution:
    def sumOfEncryptedInt(self, nums: List[int]) -> int:
        total = 0
        for x in nums:
            biggest = 0
            ones = 0
            while x > 0:
                biggest = max(biggest, x % 10)
                ones = ones * 10 + 1  # 1, 11, 111, ...
                x //= 10
            total += biggest * ones
        return total
