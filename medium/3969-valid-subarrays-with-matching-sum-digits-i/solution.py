from typing import List


class Solution:
    def countValidSubarrays(self, nums: List[int], x: int) -> int:
        n = len(nums)
        count = 0
        for left in range(n):
            total = 0
            for right in range(left, n):
                total += nums[right]
                if total % 10 != x:  # cheap test on the last digit first
                    continue
                first = total
                while first >= 10:
                    first //= 10
                if first == x:
                    count += 1
        return count
