from typing import List


class Solution:
    def diagonalPrime(self, nums: List[List[int]]) -> int:
        def is_prime(x: int) -> bool:
            if x < 2:
                return False
            d = 2
            while d * d <= x:
                if x % d == 0:
                    return False
                d += 1
            return True

        n = len(nums)
        best = 0
        for i in range(n):
            for x in (nums[i][i], nums[i][n - 1 - i]):
                if x > best and is_prime(x):
                    best = x
        return best
