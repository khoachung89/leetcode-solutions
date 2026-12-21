from typing import List


class Solution:
    def minSwaps(self, nums: List[int]) -> int:
        def digit_sum(x: int) -> int:
            s = 0
            while x:
                s += x % 10
                x //= 10
            return s

        n = len(nums)
        # order[j] = index in nums of the element that must end up at position j
        order = sorted(range(n), key=lambda i: (digit_sum(nums[i]), nums[i]))
        seen = [False] * n
        swaps = 0
        for start in range(n):
            if seen[start]:
                continue
            length = 0
            j = start
            while not seen[j]:
                seen[j] = True
                j = order[j]
                length += 1
            swaps += length - 1  # a cycle of length L needs L - 1 swaps
        return swaps
