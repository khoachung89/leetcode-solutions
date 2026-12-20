from typing import List


class Solution:
    def numberOfPairs(self, nums: List[int]) -> List[int]:
        count = {}
        for x in nums:
            count[x] = count.get(x, 0) + 1
        pairs = sum(c // 2 for c in count.values())
        return [pairs, len(nums) - 2 * pairs]
