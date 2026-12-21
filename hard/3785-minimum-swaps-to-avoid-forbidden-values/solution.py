from typing import List


class Solution:
    def minSwaps(self, nums: List[int], forbidden: List[int]) -> int:
        n = len(nums)
        count = {}  # value -> occurrences in nums plus occurrences in forbidden
        for v in nums:
            count[v] = count.get(v, 0) + 1
        for v in forbidden:
            count[v] = count.get(v, 0) + 1
        # a value placed k times needs k positions that do not forbid it
        if any(c > n for c in count.values()):
            return -1
        bad = {}  # value -> number of positions where nums[i] == forbidden[i] == value
        total = 0
        for a, b in zip(nums, forbidden):
            if a == b:
                bad[a] = bad.get(a, 0) + 1
                total += 1
        largest = max(bad.values(), default=0)
        # one swap fixes two bad positions with different values; the biggest group
        # needs one swap per member once it outnumbers all the others together
        return max((total + 1) // 2, largest)
