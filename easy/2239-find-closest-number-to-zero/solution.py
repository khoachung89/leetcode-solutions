from typing import List


class Solution:
    def findClosestNumber(self, nums: List[int]) -> int:
        best = nums[0]
        for x in nums:
            # Closer to zero wins; on a tie the larger value (the positive one) wins.
            if abs(x) < abs(best) or (abs(x) == abs(best) and x > best):
                best = x
        return best
