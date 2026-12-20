from math import isqrt
from typing import List


class Solution:
    def numSquarefulPerms(self, nums: List[int]) -> int:
        nums = sorted(nums)  # equal values side by side, for skipping duplicates
        n = len(nums)
        used = [False] * n

        def is_square(x: int) -> bool:
            r = isqrt(x)
            return r * r == x

        def build(prev: int, placed: int) -> int:
            if placed == n:
                return 1
            total = 0
            for i in range(n):
                if used[i]:
                    continue
                # Among equal values, only the first unused copy may take this slot.
                if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:
                    continue
                if placed > 0 and not is_square(prev + nums[i]):
                    continue  # prune: this neighbour pair already fails
                used[i] = True
                total += build(nums[i], placed + 1)
                used[i] = False
            return total

        return build(0, 0)
