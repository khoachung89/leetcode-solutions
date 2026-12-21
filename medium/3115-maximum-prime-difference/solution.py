from typing import List


class Solution:
    def maximumPrimeDifference(self, nums: List[int]) -> int:
        def is_prime(x: int) -> bool:
            if x < 2:
                return False
            d = 2
            while d * d <= x:
                if x % d == 0:
                    return False
                d += 1
            return True

        first = next(i for i, x in enumerate(nums) if is_prime(x))
        last = next(i for i in range(len(nums) - 1, -1, -1) if is_prime(nums[i]))
        return last - first
