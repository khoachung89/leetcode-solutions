from typing import List


class Solution:
    def countDistinctIntegers(self, nums: List[int]) -> int:
        seen = set(nums)
        for x in nums:
            r = 0
            while x:
                r = r * 10 + x % 10
                x //= 10
            seen.add(r)
        return len(seen)
