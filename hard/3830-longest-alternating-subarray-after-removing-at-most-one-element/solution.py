from typing import List


class Solution:
    def longestAlternating(self, nums: List[int]) -> int:
        n = len(nums)

        def sign(a: int, b: int) -> int:  # direction of the step a -> b
            return (b > a) - (b < a)

        # left[i]: longest alternating subarray ending at i
        left = [1] * n
        for i in range(1, n):
            s = sign(nums[i - 1], nums[i])
            if s == 0:
                left[i] = 1
            elif i >= 2 and sign(nums[i - 2], nums[i - 1]) == -s:
                left[i] = left[i - 1] + 1
            else:
                left[i] = 2

        # right[i]: longest alternating subarray starting at i
        right = [1] * n
        for i in range(n - 2, -1, -1):
            s = sign(nums[i], nums[i + 1])
            if s == 0:
                right[i] = 1
            elif i + 2 < n and sign(nums[i + 1], nums[i + 2]) == -s:
                right[i] = right[i + 1] + 1
            else:
                right[i] = 2

        best = max(left)
        # remove nums[i] and glue the run ending at i - 1 to the run starting at i + 1
        for i in range(1, n - 1):
            s = sign(nums[i - 1], nums[i + 1])
            if s == 0:
                continue
            a = left[i - 1] if i >= 2 and sign(nums[i - 2], nums[i - 1]) == -s else 1
            b = right[i + 1] if i + 2 < n and sign(nums[i + 1], nums[i + 2]) == -s else 1
            best = max(best, a + b)
        return best
